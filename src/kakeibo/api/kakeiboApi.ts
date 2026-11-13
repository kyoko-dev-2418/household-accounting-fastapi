import type { ExpenseFormItem, ExpenseItem } from "../components/kakeibotype";

export const fetchExpenses = async (): Promise<ExpenseItem[]> => {
  const res = await fetch("http://127.0.0.1:8000/expenses/");
  if (!res.ok) throw new Error(`fetchExpenses:${res.statusText}`);
  return res.json();
};

export const addExpense = async (
  expense: ExpenseFormItem,
): Promise<ExpenseItem> => {
  const res = await fetch("http://127.0.0.1:8000/expenses/", {
    method: "post",
    headers: {
      "Content-Type": "application/json", 
    },
    body: JSON.stringify(expense),
  });
  if (!res.ok) throw new Error(`addExpenses:${res.statusText}`);
  return res.json();
};
