import axios from "axios";
import { toast } from "sonner";

export const searchUsersApi = async (query: string) => {
  if (!query) return [];
  try {
    const res = await axios.get(`https://api.github.com/search/users`, {
      params: { q: query, per_page: 5 },
    });
    return res.data.items;
  } catch (error) {
    toast(`Error while fetching users`, {
      description: `${error}`,
      position: "top-right",
    });
  }
};

export const getUserReposApi = async (username: string) => {
  try {
    const res = await axios.get(
      `https://api.github.com/users/${username}/repos`
    );
    return res.data;
  } catch (error) {
    toast(`Error while fetching repositories of ${username}`, {
      description: `${error}`,
      position: "top-right",
    });
  }
};
