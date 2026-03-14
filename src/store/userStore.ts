import { create } from "zustand";
import type { IUser } from "../types";
import { devtools } from "zustand/middleware";

interface IUserStore {
  user: null | IUser;
  setUser: (data: IUser) => void;
}

export const userStore = create<IUserStore>()(
  devtools((set) => ({
    user: null,
    setUser: (data: IUser) => set({ user: data }),
  }))
);
