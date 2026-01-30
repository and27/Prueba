import type { User } from "./user.types";

const API_URL =
  import.meta.env.VITE_API_URL || "https://gorest.co.in/public/v2/";

async function http<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);

  if (!res.ok) {
    throw new Error("Error");
  }

  return await res.json();
}

export const usersApi = {
  list: async () => {
    return await http<User[]>("/users");
  },
};
