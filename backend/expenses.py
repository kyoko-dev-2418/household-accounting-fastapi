from schemas import ExpenseCreate, ExpenseResponse,ExpenseCategory
from storage import create_expense,get_expenses
from fastapi import APIRouter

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
