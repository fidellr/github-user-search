import { useQuery } from "@tanstack/react-query";
import { searchUsersApi } from "../api/github";
import type { GithubUserEntity } from "../types/GithubUserEntity";

export const useGithubUsers = (query: string) => {
  return useQuery<GithubUserEntity[]>({
    queryKey: ["users", query],
    queryFn: () => searchUsersApi(query),
    enabled: !!query,
    // retryOnMount: false,
  });
};
