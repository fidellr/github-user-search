import { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { UserCollapsible } from "@/components/UserCollapsible";
import { useGithubUsers } from "@/hooks/useGithubUsers";
import { Skeleton } from "@/components/ui/skeleton";

export const Home = () => {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");

  const { data: users = [], isLoading: loadingUsers } = useGithubUsers(search);

  const renderLoadingIndicator = () => {
    return (
      loadingUsers &&
      Array.from({ length: 3 }).map((_, n) => (
        <div
          key={n}
          className="rounded-md border px-4 h-[42px] w-full max-w-64 mt-4"
        >
          <Skeleton className="w-full my-2 h-6" />
        </div>
      ))
    );
  };

  return (
    <div className="m-4">
      <SearchBar
        value={query}
        onChange={setQuery}
        onSearch={() => setSearch(query)}
      />
      {users.length > 0 && (
        <p className="my-2 text-sm text-gray-600">
          Showing users for "{search}"
        </p>
      )}
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap">
        {renderLoadingIndicator()}
        {users.length > 0 &&
          users.map((user) => <UserCollapsible key={user.id} user={user} />)}
      </div>
    </div>
  );
};
