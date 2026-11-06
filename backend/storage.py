from schemas import ExpenseCreate, ExpenseResponse

# メモリ上に支出データを保持
expenses: list[ExpenseResponse] = []

# 次に採番するID
next_id = 1


def create_expense(expense: ExpenseCreate) -> ExpenseResponse:
    global next_id

    new_expense = ExpenseResponse(
        id=next_id,
        **expense.model_dump()
    )

    expenses.append(new_expense)
    next_id += 1

    return new_expense



# def get_expenses() -> list[ ExpenseResponse]:
#     return expenses



def get_expenses(category: ExpenseCategory | None = None) -> list[ExpenseResponse]:
    if category is None:
        return expenses

    return [
        expense
        for expense in expenses
        if expense.category == category
    ]