import { toast } from "sonner";
import { InferRequestType, InferResponseType } from "hono";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { client } from "@/lib/rpc"

type ResponseType = InferResponseType<typeof client.api.workspaces[":workspaceId"]["join"]["$post"], 200>;
type RequestType = InferRequestType<typeof client.api.workspaces[":workspaceId"]["join"]["$post"]>;

type ErrorResponse = {
  error?: string;
};

export const useJoinWorkspace = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation<
    ResponseType,
    Error,
    RequestType
  >({
    mutationFn: async ({ param, json }) => {
      const response = await client.api.workspaces[":workspaceId"]["join"]["$post"]({ param, json });

      if (!response.ok) {
        const error = (await response.json()) as ErrorResponse;

        throw new Error(
          error.error ?? "Failed to join workspace!"
        );
      }

      return await response.json();
    },
    onSuccess: ({ data }) => {
      toast.success("You have successfully joined the workspace.");
      queryClient.invalidateQueries({ queryKey: ["workspaces"] });
      queryClient.invalidateQueries({ queryKey: ["workspaces", data.$id] });
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  return mutation;
};

