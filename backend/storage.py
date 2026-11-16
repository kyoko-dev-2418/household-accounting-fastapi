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


def get_expenses(category: ExpenseCategory | None = None) -> list[ExpenseResponse]:
    if category is None:
        return expenses

    return [
        expense
        for expense in expenses
        if expense.category == category
    ]


def update_expense(expense_id: int,expense: ExpenseCreate):
    if not any(expense_id == n.id for n in expenses):
        return None

    new_expenses=[ExpenseResponse(id=n.id, **expense.model_dump()) if expense_id == n.id else n for n in expenses]
    expenses[:]=new_expenses
    return ExpenseResponse(id=expense_id, **expense.model_dump())


def delete_expense(expense_id: int):
    if not any(expense_id == n.id for n in expenses):
        return False

    expenses[:] = [
        n for n in expenses if n.id != expense_id
    ]

    return True