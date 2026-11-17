from schemas import ExpenseCreate, ExpenseResponse,ExpenseCategory
from storage import create_expense,get_expenses,update_expense,delete_expense
from fastapi import HTTPException,Response,APIRouter

router = APIRouter(
    prefix="/expenses"
)


@router.post("/", response_model=ExpenseResponse)
def post_expense(expense: ExpenseCreate):
    new_expense = create_expense(expense)
    return new_expense



@router.get("/", response_model=list[ExpenseResponse])
def get_expenses_api(category: ExpenseCategory|None=None):
    stored_expenses = get_expenses(category)
    return stored_expenses


@router.put("/{expense_id}", response_model=ExpenseResponse)
def update_expense_api(expense_id:int,expense: ExpenseCreate):
    new_expense = update_expense(expense_id,expense)
    if new_expense is None:
        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )

    return new_expense


@router.delete("/{expense_id}",status_code=204)
def delete_expense_api(expense_id:int):
    deleted = delete_expense(expense_id)

    if not deleted:
        raise HTTPException(
            status_code=404,
            detail="Expense not found"
        )

    return Response(status_code=204)