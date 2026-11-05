from datetime import date
from enum import Enum

from pydantic import BaseModel, Field, field_validator



# 支出カテゴリ
class ExpenseCategory(str, Enum):
    FOOD_EXPENSES = "foodExpenses"
    TRANSPORTATION_EXPENSES = "transportationExpenses"
    EDUCATION = "education"
    ENTERTAINMENT = "entertainment"
    OTHER = "other"


# FEから受け取る登録用データ
class ExpenseCreate(BaseModel):
    day: date
    title: str = Field(max_length=150)
    amount: int = Field(gt=0, strict=True)
    category: ExpenseCategory

    # 空文字・空白のみを禁止
    @field_validator("title")
    @classmethod
    def validate_title(cls, value):
        if not value.strip():
            raise ValueError("title cannot be empty")
        return value

    # 日付の範囲を検証
    @field_validator("day")
    @classmethod
    def validate_day(cls, value):
        if not (2000 <= value.year <= 2100):
            raise ValueError("day must be between 2000 and 2100")
        return value


# FEに返す登録後のデータ
class ExpenseResponse(ExpenseCreate):
    id: int
