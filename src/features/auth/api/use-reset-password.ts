import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  InferRequestType,
  InferResponseType,
} from "hono";
import { useMutation } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

type ResponseType = InferResponseType<
  typeof client.api.auth["reset-password"]["$post"]
>;

type RequestType = InferRequestType<
  typeof client.api.auth["reset-password"]["$post"]
>;

type ErrorResponse = {
  error?: string;
}

export const useResetPassword = () => {
  const router = useRouter();

  const mutation = useMutation<
    ResponseType,
    Error,
    RequestType
  >({
    mutationFn: async ({ json }) => {
      const response =
        await client.api.auth["reset-password"]["$post"]({
          json,
        });

      if (!response.ok) {
        const error = (await response.json()) as ErrorResponse;

        throw new Error(
          error.error ?? "Failed to reset password!"
        );
      }

      return await response.json();
    },

    onSuccess: () => {
      toast.success("Password reset successfully!");

      router.push("/sign-in");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return mutation;
};