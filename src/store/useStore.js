import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

// ================================
// 🔹 STORAGE KEYS (CLEAN + CENTRALIZED)
// ================================
const STORAGE_KEYS = {
  DATA: "data",
  ROLE: "role",
  DARK: "darkMode",
  FILTERS: "filters"
};

// ================================
// 🔹 SAFE LOAD (NO CRASH)
// ================================
const load = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    console.warn(`⚠️ Failed to load ${key}`);
    return fallback;
  }
};

// ================================
// 🔹 SAFE SAVE
// ================================
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.warn(`⚠️ Failed to save ${key}`);
  }
};

// ================================
// 🔹 ZUSTAND STORE
// ================================
export const useStore = create((set, get) => ({

  // ================================
  // 🔹 STATE
  // ================================
  transactions: load(STORAGE_KEYS.DATA, []),

  role: load(STORAGE_KEYS.ROLE, "viewer"),

  darkMode: load(STORAGE_KEYS.DARK, false),

  filters: load(STORAGE_KEYS.FILTERS, {
    category: "",
    type: ""
  }),

  // ================================
  // 🔹 TRANSACTIONS
  // ================================

  addTransaction: (t) =>
    set((state) => {
      const newTransaction = {
        ...t,
        id: uuidv4(),
        createdAt: new Date().toISOString() // 🔥 extra metadata (no break)
      };

      const updated = [...state.transactions, newTransaction];
      save(STORAGE_KEYS.DATA, updated);

      return { transactions: updated };
    }),

  deleteTransaction: (id) =>
    set((state) => {
      const updated = state.transactions.filter((t) => t.id !== id);
      save(STORAGE_KEYS.DATA, updated);

      return { transactions: updated };
    }),

  updateTransaction: (updatedT) =>
    set((state) => {
      const updated = state.transactions.map((t) =>
        t.id === updatedT.id
          ? { ...updatedT, updatedAt: new Date().toISOString() } // 🔥 track update
          : t
      );

      save(STORAGE_KEYS.DATA, updated);

      return { transactions: updated };
    }),

  // ================================
  // 🔹 ROLE
  // ================================
  setRole: (role) => {
    save(STORAGE_KEYS.ROLE, role);
    set({ role });
  },

  // ================================
  // 🔹 DARK MODE
  // ================================
  toggleDark: () =>
    set((state) => {
      const updated = !state.darkMode;
      save(STORAGE_KEYS.DARK, updated);

      return { darkMode: updated };
    }),

  // ================================
  // 🔹 FILTERS
  // ================================
  setFilters: (newFilters) =>
    set((state) => {
      const updated = { ...state.filters, ...newFilters };
      save(STORAGE_KEYS.FILTERS, updated);

      return { filters: updated };
    }),

  resetFilters: () =>
    set(() => {
      const reset = { category: "", type: "" };
      save(STORAGE_KEYS.FILTERS, reset);

      return { filters: reset };
    }),

  // ================================
  // 🔥 BONUS (NO FUNCTIONAL CHANGE)
  // ================================

  clearAllTransactions: () =>
    set(() => {
      save(STORAGE_KEYS.DATA, []);
      return { transactions: [] };
    }),

  getSummary: () => {
    const transactions = get().transactions;

    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((a, b) => a + b.amount, 0);

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((a, b) => a + b.amount, 0);

    return {
      income,
      expense,
      balance: income - expense
    };
  }

}));