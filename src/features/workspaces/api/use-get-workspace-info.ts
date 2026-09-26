import { useQuery } from "@tanstack/react-query";

import { client } from "@/lib/rpc";

interface UseGetWorkspaceInfoProps {
  workspaceId: string;
  inviteCode: string;
}

export const useGetWorkspaceInfo = ({
  workspaceId,
  inviteCode,
}: UseGetWorkspaceInfoProps) => {
  const query = useQuery({
    queryKey: ["workspace-info", workspaceId, inviteCode],
    queryFn: async () => {
      const response =
        await client.api.workspaces[":workspaceId"].info[":inviteCode"].$get({
          param: {
            workspaceId,
            inviteCode,
          },
        });

      if (!response.ok) {
        throw new Error(
          response.status === 400
            ? "INVALID_INVITE"
            : "FAILED_TO_FETCH_WORKSPACE_INFO"
        );
      }

      const { data } = await response.json();

      return data;
    },
    enabled: Boolean(workspaceId && inviteCode),
  });

  return query;
};