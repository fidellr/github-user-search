import type { GithubRepoEntity } from "@/types/GithubRepoEntity";

type Props = { repos: GithubRepoEntity[] };

export const RepoList = ({ repos }: Props) => (
  <div>
    {repos.map((repo) => (
      <div key={repo.id}>
        <strong>{repo.name}</strong> ⭐ {repo.stargazers_count}
        <p>{repo.description}</p>
      </div>
    ))}
  </div>
);
