from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from psycopg import Connection

from app.api.v1.endpoints import (
    auth,
    biblioteca,
    categoria,
    emprestimo,
    exemplar,
    livro,
    usuario,
)
from app.core.database import get_db

app = FastAPI(title="Biblioteca IFRN API", version="1.0.0")

# permite que o front (Vite) acesse a API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/v1/auth")
app.include_router(usuario.router, prefix="/api/v1/usuarios")
app.include_router(categoria.router, prefix="/api/v1/categorias")
app.include_router(livro.router, prefix="/api/v1/livros")
app.include_router(biblioteca.router, prefix="/api/v1/bibliotecas")
app.include_router(exemplar.router, prefix="/api/v1/exemplares")
app.include_router(emprestimo.router, prefix="/api/v1/emprestimos")


@app.get("/")
def test(db: Connection = Depends(get_db)):
    with db.cursor() as cursor:
        cursor.execute("SELECT 1")
        return {"message": "API working"}


@app.get("/health")
def health_check():
    return {"status": "ok"}