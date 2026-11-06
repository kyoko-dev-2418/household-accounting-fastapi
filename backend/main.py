from fastapi import FastAPI

from schemas import ExpenseCreate, ExpenseResponse,ExpenseCategory
from storage import create_expense,get_expenses

app = FastAPI()


@app.post("/expenses", response_model=ExpenseResponse)
def post_expense(expense: ExpenseCreate):
    new_expense = create_expense(expense)
    return new_expense



@app.get("/expenses", response_model=list[ExpenseResponse])
def get_expenses_api(category: ExpenseCategory|None=None):
    stored_expenses = get_expenses(category)
    return stored_expenses
