import { useQuery } from "@tanstack/react-query";
import { getUserReposApi } from "../api/github";
import type { GithubRepoEntity } from "../types/GithubRepoEntity";

export const useGithubRepos = (username: string) => {
  return useQuery<GithubRepoEntity[]>({
    queryKey: ["repos", username],
    queryFn: () => getUserReposApi(username),
    enabled: !!username,
    // retryOnMount: false,
  });
};
