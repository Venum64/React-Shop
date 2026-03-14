import { create } from "zustand";

interface ICounterStore {
  count: number;
  incr: () => void;
  decr: () => void;
}

export const counterStore = create<ICounterStore>()((set) => ({
  count: 0,
  incr: () => set((state) => ({ count: state.count + 1 })),
  decr: () => set((state) => ({ count: state.count - 1 })),
}));
