import type { ExpenseFormItem, ExpenseItem } from "./kakeibotype";
import KakeiboFormField from "./kakeiboFormField";
import { useKakeiboForm } from "../hooks/useKakeiboForm";

type kakeiboFormProps = {
  handleEditingCancel: () => void;
  saveExpense: (nextExpense: ExpenseFormItem) => void;
  editingExpense: ExpenseItem | null;
  postError:string|null;
  postLoading:boolean
};

const EditModal = ({
  handleEditingCancel,
  saveExpense,postError,
  editingExpense,postLoading
}: kakeiboFormProps) => {
  const {
    title,
    setTitle,
    day,
    setDay,
    amount,
    setAmount,
    category,
    setCategory,
    error,
    setError,
    resetForm,
  } = useKakeiboForm(editingExpense);

  return (
    <div className="kakeiboModal">
      <div className="kakeiboInner">
        <KakeiboFormField
          key={editingExpense?.id}
          title={title}
          setTitle={setTitle}
          day={day}
          setDay={setDay}
          amount={amount}
          setAmount={setAmount}
          category={category}
          setCategory={setCategory}
          error={error}
          setError={setError}
          saveExpense={saveExpense}
          resetForm={resetForm}
          postError={postError}
          postLoading={postLoading}
        />

        {editingExpense !== null && (
          <button
            type="button"
            onClick={() => {
              handleEditingCancel();
            }}
            className="cancelButton"
          >
            キャンセル
          </button>
        )}
      </div>
    </div>
  );
};

export default EditModal;
