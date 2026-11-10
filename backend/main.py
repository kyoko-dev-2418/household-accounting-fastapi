from fastapi import FastAPI
from expenses import router

app = FastAPI()

# APIRouterをメインアプリに組み込む
app.include_router(router)
