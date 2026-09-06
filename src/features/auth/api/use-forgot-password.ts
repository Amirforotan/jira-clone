import { toast } from "sonner";
import { InferRequestType, InferResponseType } from "hono";
import { useMutation } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<typeof client.api.auth["forgot-password"]["$post"]>;
type RequestType = InferRequestType<typeof client.api.auth["forgot-password"]["$post"]>;

type ErrorResponse = {
  error?: string;
};

export const useForgotPassword = () => {
  const mutation = useMutation<
    ResponseType,
    Error,
    RequestType
  >({
    mutationFn: async ({ json }) => {
      const response = await client.api.auth["forgot-password"]["$post"]({
        json,
      });

      if (!response.ok) {
        const error = (await response.json()) as ErrorResponse;

        throw new Error(
          error.error ?? "Failed to send reset link!"
        );
      }

      return await response.json();
    },

    onSuccess: () => {
      toast.success("If an account exists for this email, we've sent a password reset link.");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return mutation;
};