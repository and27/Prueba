import { create } from "zustand";
import type { User } from "../domain/user.types";
import { usersApi } from "../domain/user.logic";

interface iUserStore {
  users: User[];
  fetch: () => {};
  create: (user: User) => {};
  update: (user: Partial<User>) => {};
  delete: (id: string) => {};
}

export const useUserStore = create<iUserStore>((set) => ({
  users: [],
  fetch: async () => {
    const usersFromAPI = await usersApi.list();
    set({ users: usersFromAPI });
  },
  create: () => {},
  update: () => {},
  delete: () => {},
}));
