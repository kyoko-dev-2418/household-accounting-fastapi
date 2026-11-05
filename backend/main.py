from fastapi import FastAPI

from schemas import ExpenseCreate, ExpenseResponse
from storage import create_expense

app = FastAPI()


@app.post("/expenses", response_model=ExpenseResponse)
def post_expense(expense: ExpenseCreate):
    new_expense = create_expense(expense)
    return new_expense
