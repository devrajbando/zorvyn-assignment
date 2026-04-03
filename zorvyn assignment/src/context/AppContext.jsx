import { createContext, useContext, useReducer, useMemo } from "react";
import { transactions as initialTransactions, categories } from "../mockData.js";

// ─── Initial State ────────────────────────────────────────────────────────────

const initialState = {
  transactions: initialTransactions,
  role: "admin", // "admin" | "viewer"
  filters: {
    search: "",
    type: "all",       // "all" | "income" | "expense"
    category: "all",   // "all" | any category string
    sortBy: "date",    // "date" | "amount"
    sortDir: "desc",   // "asc" | "desc"
  },
  activePage: "overview", // "overview" | "transactions" | "insights"
};

// ─── Action Types ─────────────────────────────────────────────────────────────

export const ACTIONS = {
  SET_ROLE:        "SET_ROLE",
  SET_PAGE:        "SET_PAGE",
  SET_FILTER:      "SET_FILTER",
  RESET_FILTERS:   "RESET_FILTERS",
  ADD_TRANSACTION: "ADD_TRANSACTION",
  EDIT_TRANSACTION:"EDIT_TRANSACTION",
  DELETE_TRANSACTION: "DELETE_TRANSACTION",
};

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state, action) {
  switch (action.type) {

    case ACTIONS.SET_ROLE:
      return { ...state, role: action.payload };

    case ACTIONS.SET_PAGE:
      return { ...state, activePage: action.payload };

    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case ACTIONS.RESET_FILTERS:
      return { ...state, filters: initialState.filters };

    case ACTIONS.ADD_TRANSACTION: {
      const newTx = {
        ...action.payload,
        id: Date.now(),
        amount: Number(action.payload.amount),
      };
      return { ...state, transactions: [newTx, ...state.transactions] };
    }

    case ACTIONS.EDIT_TRANSACTION: {
      const updated = state.transactions.map((tx) =>
        tx.id === action.payload.id
          ? { ...tx, ...action.payload, amount: Number(action.payload.amount) }
          : tx
      );
      return { ...state, transactions: updated };
    }

    case ACTIONS.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter((tx) => tx.id !== action.payload),
      };

    default:
      return state;
  }
}

// ─── Context & Provider ───────────────────────────────────────────────────────

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // ── Derived: filtered + sorted transactions ────────────────────────────────
  const filteredTransactions = useMemo(() => {
    const { search, type, category, sortBy, sortDir } = state.filters;

    let result = [...state.transactions];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (tx) =>
          tx.description.toLowerCase().includes(q) ||
          tx.category.toLowerCase().includes(q)
      );
    }

    if (type !== "all") {
      result = result.filter((tx) => tx.type === type);
    }

    if (category !== "all") {
      result = result.filter((tx) => tx.category === category);
    }

    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === "date") {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (sortBy === "amount") {
        comparison = a.amount - b.amount;
      }
      return sortDir === "desc" ? -comparison : comparison;
    });

    return result;
  }, [state.transactions, state.filters]);

  // ── Derived: summary stats for the current transaction set ────────────────
  const summary = useMemo(() => {
    const allTx = state.transactions;

    const totalIncome  = allTx.filter((t) => t.type === "income") .reduce((s, t) => s + t.amount, 0);
    const totalExpenses= allTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const totalBalance = totalIncome - totalExpenses;

    // June only (current month in mock data)
    const juneTx       = allTx.filter((t) => t.date.startsWith("2025-06"));
    const juneIncome   = juneTx.filter((t) => t.type === "income") .reduce((s, t) => s + t.amount, 0);
    const juneExpenses = juneTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

    // May for comparison
    const mayTx        = allTx.filter((t) => t.date.startsWith("2025-05"));
    const mayIncome    = mayTx.filter((t) => t.type === "income") .reduce((s, t) => s + t.amount, 0);
    const mayExpenses  = mayTx.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

    const incomeDelta  = mayIncome   > 0 ? ((juneIncome   - mayIncome)   / mayIncome)   * 100 : 0;
    const expenseDelta = mayExpenses > 0 ? ((juneExpenses - mayExpenses) / mayExpenses) * 100 : 0;

    // Spending by category (all time)
    const byCategory = categories
      .filter((c) => c !== "Income")
      .map((cat) => ({
        category: cat,
        total: allTx
          .filter((t) => t.type === "expense" && t.category === cat)
          .reduce((s, t) => s + t.amount, 0),
      }))
      .filter((c) => c.total > 0)
      .sort((a, b) => b.total - a.total);

    const totalCategorySpend = byCategory.reduce((s, c) => s + c.total, 0);
    const categoryBreakdown  = byCategory.map((c) => ({
      ...c,
      pct: totalCategorySpend > 0 ? Math.round((c.total / totalCategorySpend) * 100) : 0,
    }));

    // Insights
    const topCategory     = categoryBreakdown[0] ?? null;
    const savingsRate     = juneIncome > 0
      ? Math.round(((juneIncome - juneExpenses) / juneIncome) * 100)
      : 0;
    const largestExpense  = [...allTx]
      .filter((t) => t.type === "expense")
      .sort((a, b) => b.amount - a.amount)[0] ?? null;

    return {
      totalBalance,
      totalIncome,
      totalExpenses,
      juneIncome,
      juneExpenses,
      incomeDelta:  Math.round(incomeDelta),
      expenseDelta: Math.round(expenseDelta),
      categoryBreakdown,
      topCategory,
      savingsRate,
      largestExpense,
    };
  }, [state.transactions]);

  const value = {
    ...state,
    filteredTransactions,
    summary,
    categories,
    dispatch,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}