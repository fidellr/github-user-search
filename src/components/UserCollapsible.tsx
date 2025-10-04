import { useState } from "react";
import { ChevronDown, ChevronUp, Star } from "lucide-react";
import { useGithubRepos } from "@/hooks/useGithubRepos";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type CollapsibleRootProps = {
  user: { id: number; login: string };
};

export const UserCollapsible = ({ user }: CollapsibleRootProps) => {
  const [selectedUser, setSelectedUser] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = (username: string) => {
    setIsOpen(!isOpen);
    setSelectedUser(username);
  };

  return (
    <Collapsible
      className="w-full md:max-w-64"
      open={isOpen}
      onOpenChange={() => toggleOpen(user.login)}
    >
      <CollapsibleTrigger asChild>
        <div className="flex justify-between rounded-md border px-4 py-2 mb-2 text-md">
          <p>{user.login}</p>
          <div className="cursor-pointer">
            {!isOpen ? <ChevronDown /> : <ChevronUp />}
          </div>
        </div>
      </CollapsibleTrigger>
      <UserCollapsibleItem username={selectedUser} />
    </Collapsible>
  );
};

const UserCollapsibleItem = ({ username }: { username: string }) => {
  const { data: repos = [], isLoading: loadingRepos } =
    useGithubRepos(username);

  return (
    <>
      {loadingRepos && (
        <div className="rounded-md border px-4 py-2">
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-full h-12 mt-2" />
        </div>
      )}
      {!loadingRepos &&
        repos.length > 0 &&
        repos.map((repo) => (
          <CollapsibleContent
            key={repo.id}
            className="flex flex-col gap-2 mb-2"
          >
            <div className="rounded-md border px-4 py-2 text-sm">
              <div className="flex flex-row justify-between items-center">
                <p className="font-semibold break-all">{repo.name}</p>
                <div className="flex items-center gap-1">
                  <p className="text-sm">{repo.stargazers_count}</p>
                  <Star size={14} fill="black" />
                </div>
              </div>
              {repo.description?.length > 0 && (
                <p className="pt-2 break-all">{repo.description}</p>
              )}
            </div>
          </CollapsibleContent>
        ))}
    </>
  );
};
