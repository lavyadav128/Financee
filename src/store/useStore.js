import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

// 🔹 Helper to load from localStorage
const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};

// 🔹 Helper to save to localStorage
const save = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const useStore = create((set) => ({
  // ================================
  // 🔹 STATE
  // ================================
  transactions: load("data", []),

  role: load("role", "viewer"),

  darkMode: load("darkMode", false),

  // 🔥 NEW: Filters (IMPORTANT)
  filters: load("filters", {
    category: "",
    type: "",
  }),

  // ================================
  // 🔹 TRANSACTIONS
  // ================================
  addTransaction: (t) =>
    set((state) => {
      const updated = [...state.transactions, { ...t, id: uuidv4() }];
      save("data", updated);
      return { transactions: updated };
    }),

  deleteTransaction: (id) =>
    set((state) => {
      const updated = state.transactions.filter((t) => t.id !== id);
      save("data", updated);
      return { transactions: updated };
    }),

  updateTransaction: (updatedT) =>
    set((state) => {
      const updated = state.transactions.map((t) =>
        t.id === updatedT.id ? updatedT : t
      );
      save("data", updated);
      return { transactions: updated };
    }),

  // ================================
  // 🔹 ROLE
  // ================================
  setRole: (role) => {
    save("role", role);
    set({ role });
  },

  // ================================
  // 🔹 DARK MODE
  // ================================
  toggleDark: () =>
    set((state) => {
      const updated = !state.darkMode;
      save("darkMode", updated);
      return { darkMode: updated };
    }),

  // ================================
  // 🔥 FILTERS (NEW)
  // ================================
  setFilters: (newFilters) =>
    set((state) => {
      const updated = { ...state.filters, ...newFilters };
      save("filters", updated);
      return { filters: updated };
    }),

  resetFilters: () =>
    set(() => {
      const reset = { category: "", type: "" };
      save("filters", reset);
      return { filters: reset };
    }),
}));