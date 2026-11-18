import type { ExpenseFormItem, ExpenseItem } from "../components/kakeibotype";

export const fetchExpenses = async (): Promise<ExpenseItem[]> => {
  const res = await fetch("http://127.0.0.1:8000/expenses/");
  if (!res.ok) throw new Error(`fetchExpenses:${res.status},${res.statusText}`);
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
  if (!res.ok) throw new Error(`addExpenses:${res.status},${res.statusText}`);
  return res.json();
};

export const editExpense = async (
  id: number,
  expense: ExpenseFormItem,
): Promise<ExpenseItem> => {
  const res=await fetch(`http://127.0.0.1:8000/expenses/${id}`,{
    method:"put",
    headers:{
      "Content-Type":"application/json",
    },
    body:JSON.stringify(expense)
  })
  if(!res.ok)throw new Error(`editExpense:${res.status},${res.statusText}`)
    return res.json();
};

export const deleteExpense=async(id:number)=>{
  const res=await fetch(`http://127.0.0.1:8000/expenses/${id}`,{
    method:"delete"
  })
  if(!res.ok)throw new Error(`deleteExpense:${res.status},${res.statusText}`)
    return res.status;
}