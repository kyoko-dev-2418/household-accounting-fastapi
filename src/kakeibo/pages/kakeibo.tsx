import { useEffect, useRef, useState } from "react";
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
import { transformExpenses, filteredExpenses } from "../utils/utils";
import { selectCategoryLabels } from "../constants/kakeiboConstants";
import {
  addExpense,
  deleteExpense,
  editExpense,
  fetchExpenses,
} from "../api/kakeiboApi";

const Kakeibo = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<selectedCategoryType>("all");
  const [editingExpense, setEditingExpense] = useState<ExpenseItem | null>(
    null,
  );
  const [expenseList, setExpenseList] = useState<ExpenseItem[] | null>(null);
  const [getError, setGetError] = useState<null | string>(null);
  const [getLoading, setGetLoading] = useState(false);
  const [postError, setPostError] = useState<null | string>(null);
  const [postLoading, setPostLoading] = useState(false);
  const isSubmitting = useRef(false);
  const [deleteError, setDeleteError] = useState<null | string>(null);
  const isDeleting = useRef(false);
  useEffect(() => {
    const expensesData = async () => {
      try {
        setGetLoading(true);
        setGetError(null);

        const data: ExpenseItem[] = await fetchExpenses();
        setExpenseList(data);
      } catch (error) {
        if (error instanceof Error) {
          setGetError(error.message);
        } else {
          setGetError(
            "予想外のエラーが発生し、家計簿一覧の取得に失敗しました。",
          );
        }
      } finally {
        setGetLoading(false);
      }
    };

    expensesData();
  }, []);

  const saveExpense = async (formatExpense: ExpenseFormItem) => {
    if (
      expenseList === null ||
      getLoading === true ||
      isSubmitting.current === true
    )
      return;

    try {
      setPostLoading(true);
      isSubmitting.current = true;
      setPostError(null);

      if (editingExpense) {
        const editData = await editExpense(editingExpense.id, formatExpense);
        const nextExpenseList = expenseList.map((item) => {
          return editingExpense.id === item.id ? editData : item;
        });
        setExpenseList(nextExpenseList);
        setEditingExpense(null);
      } else {
        const data = await addExpense(formatExpense);
        setExpenseList([...expenseList, data]);
      }
    } catch (err) {
      if (err instanceof Error) {
        setPostError("保存が失敗しました。");
      } else {
        setPostError("予想外のエラーが発生し、保存が失敗しました。");
      }
    } finally {
      setPostLoading(false);
      isSubmitting.current = false;
    }
  };
  const filterList = () => {
    if (expenseList === null) return undefined;
    const expenseDisplayList = transformExpenses(expenseList);
    return filteredExpenses(expenseDisplayList, selectedCategory);
  };
  const handleEditing = (id: number) => {
    if (expenseList === null || getLoading === true) return;
    const editItem = expenseList.find((expense) => expense.id === id);
    if (editItem) {
      setEditingExpense(editItem);
    }
  };

  const handleEditingCancel = () => {
    setEditingExpense(null);
  };

  const handleDeleteItem = async (id: number) => {
    if (expenseList === null || getLoading === true||isDeleting.current===true) return;
    try {
      setDeleteError(null);
      isDeleting.current=true;
      await deleteExpense(id);
      const newItem = expenseList.filter((item) => item.id !== id);
      // localStorage.setItem("kakeibo", JSON.stringify(newItem));
      setExpenseList(newItem);
    } catch (err) {
      if (err instanceof Error) {
        setDeleteError("削除に失敗しました。");
      } else {
        setDeleteError("予想外のエラーが発生し、削除に失敗しました。");
      }
    }finally{
      isDeleting.current=false
    }
  };

  const list = filterList();
  return (
    <div className="expensePage">
      <h2>家計簿</h2>
      {/* フォーム */}
      {editingExpense === null ? (
        <KakeiboForm
          saveExpense={saveExpense}
          postError={postError}
          postLoading={postLoading}
        />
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
      {getLoading ? (
        <p>読み込み中...</p>
      ) : getError !== null ? (
        <p>{getError}</p>
      ) : !list ? (
        <p>家計簿リストの取得に失敗しました</p>
      ) : list.length > 0 ? (
        list.map((item: ExpenseDisplayItem) => (
          <ExpenseInputList
            key={item.id}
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
      {deleteError !== null && <p>{deleteError}</p>}

      {/* 編集フォーム */}
      {editingExpense !== null && (
        <EditModal
          key={editingExpense?.id}
          handleEditingCancel={handleEditingCancel}
          editingExpense={editingExpense}
          saveExpense={saveExpense}
          postError={postError}
          postLoading={postLoading}
        />
      )}
    </div>
  );
};

export default Kakeibo;
