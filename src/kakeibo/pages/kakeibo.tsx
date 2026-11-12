import { useEffect, useState } from "react";
import "./kakeibo.css";
import type {
  ExpenseDisplayItem,
  ExpenseFormItem,
  ExpenseItem,
  selectedCategoryType,
} from "../components/kakeibotype";
import KakeiboForm from "../components/kakeiboForm";
import ExpenseInputList from "../components/ExpenseInputList";
import EditModal from "../components/editModal";
import {
  transformExpenses,
  filteredExpenses,
  // getExpenseFromStorage,
} from "../utils/utils";
import { selectCategoryLabels } from "../constants/kakeiboConstants";

const Kakeibo = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<selectedCategoryType>("all");
  const [editingExpense, setEditingExpense] = useState<ExpenseItem | null>(
    null,
  );
  const [expenseList, setExpenseList] = useState<ExpenseItem[] | null>(null);
  const [error, setError] = useState<null | string>(null);
  const [loading, setLoading] = useState(false);

  const fetchExpenses = async (): Promise<ExpenseItem[]> => {
    const res = await fetch("http://127.0.0.1:8000/expenses/");
    if (!res.ok) throw new Error(`fetchExpenses:${res.statusText}`);
    return res.json();
  };

  useEffect(() => {
    const expensesData = async () => {
      try {
        setLoading(true);
        setError(null);

        const data: ExpenseItem[] = await fetchExpenses();
        setExpenseList(data);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("予想外のエラーが発生し、家計簿一覧の取得に失敗しました。");
        }
      } finally {
        setLoading(false);
      }
    };

    expensesData();
  }, []);

  const saveExpense = (FormatExpense: ExpenseFormItem) => {
    if (expenseList === null || loading === true) return;
    const nextExpenseList = editingExpense
      ? expenseList.map((item) => {
          return editingExpense.ID === item.ID
            ? { ...FormatExpense, ID: editingExpense.ID }
            : item;
        })
      : [...expenseList, { ...FormatExpense, ID: Date.now() }];

    setExpenseList(nextExpenseList);
    setEditingExpense(null);
    localStorage.setItem("kakeibo", JSON.stringify(nextExpenseList));
  };
  const filterList = () => {
    if (expenseList === null) return undefined;
    const expenseDisplayList = transformExpenses(expenseList);
    return filteredExpenses(expenseDisplayList, selectedCategory);
  };
  const handleEditing = (ID: number) => {
    if (expenseList === null || loading === true) return;
    const editItem = expenseList.find((expense) => expense.ID === ID);
    if (editItem) {
      setEditingExpense(editItem);
    }
  };

  const handleEditingCancel = () => {
    setEditingExpense(null);
  };

  const handleDeleteItem = (id: number) => {
    if (expenseList === null || loading === true) return;
    const newItem = expenseList.filter((item) => item.ID !== id);
    localStorage.setItem("kakeibo", JSON.stringify(newItem));
    return setExpenseList(newItem);
  };

  const list = filterList();
  return (
    <div className="expensePage">
      <h2>家計簿</h2>
      {/* フォーム */}
      {editingExpense === null ? (
        <KakeiboForm saveExpense={saveExpense} />
      ) : (
        <div style={{ height: "200px" }}></div>
      )}

      {/* タグ */}
      {selectCategoryLabels.length > 0 &&
        selectCategoryLabels.map((label) => (
          <button key={label} onClick={() => setSelectedCategory(label)}>
            {label}
          </button>
        ))}

      {/* リスト */}
      {loading ? (
        <p>読み込み中...</p>
      ) : error !== null ? (
        <p>{error}</p>
      ) : !list ? (
        <p>家計簿リストの取得に失敗しました</p>
      ) : list.length > 0 ? (
        list.map((item: ExpenseDisplayItem) => (
          <ExpenseInputList
            key={item.ID}
            item={item}
            handleEditing={handleEditing}
            handleDeleteItem={handleDeleteItem}
          />
        ))
      ) : (
        <p style={{ fontSize: "18px", marginTop: "8px" }}>
          保存項目はありません
        </p>
      )}

      {/* 編集フォーム */}
      {editingExpense !== null && (
        <EditModal
          key={editingExpense?.ID}
          handleEditingCancel={handleEditingCancel}
          editingExpense={editingExpense}
          saveExpense={saveExpense}
        />
      )}
    </div>
  );
};

export default Kakeibo;
