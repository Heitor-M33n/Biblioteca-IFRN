"""backend/app/api/v1/endpoints/auth.py — cadastro e login."""
from fastapi import APIRouter, Depends, HTTPException
from psycopg import Connection, IntegrityError
from pydantic import BaseModel, Field

from app.core.database import get_db
from app.core.deps import usuario_atual
from app.core.security import criar_token, gerar_hash, verificar_senha

router = APIRouter(tags=["auth"])


class Cadastro(BaseModel):
    nome: str
    email: str
    cpf: str = Field(min_length=11, max_length=11)
    telefone: str | None = None
    matricula: str | None = None
    senha: str = Field(min_length=8)


class Login(BaseModel):
    identificador: str  # e-mail ou matrícula
    senha: str
    manterConectado: bool = False


def dados_publicos(u):
    return {
        "id": u["id"],
        "nome": u["nome"],
        "email": u["email"],
        "tipoUsuario": u["tipo"],
    }


@router.post("/register", status_code=201)
def cadastrar(dados: Cadastro, db: Connection = Depends(get_db)):
    # quem se cadastra pelo site é sempre "comum"; administrador se define no banco
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "INSERT INTO usuario (nome, email, cpf, telefone, tipo, matricula, senha_hash) "
                "VALUES (%s, %s, %s, %s, 'comum', %s, %s) RETURNING id",
                (
                    dados.nome,
                    dados.email,
                    dados.cpf,
                    dados.telefone,
                    dados.matricula,
                    gerar_hash(dados.senha),
                ),
            )
            novo = cursor.fetchone()
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="E-mail, CPF ou matrícula já cadastrados")
    return {"id": novo["id"], "mensagem": "Cadastro realizado com sucesso"}


@router.post("/login")
def entrar(dados: Login, db: Connection = Depends(get_db)):
    with db.cursor() as cursor:
        cursor.execute(
            "SELECT id, nome, email, tipo, senha_hash FROM usuario "
            "WHERE email = %s OR matricula = %s",
            (dados.identificador, dados.identificador),
        )
        usuario = cursor.fetchone()

    # a mesma mensagem nos dois casos: não revela se o usuário existe
    if usuario is None or not verificar_senha(dados.senha, usuario["senha_hash"]):
        raise HTTPException(status_code=401, detail="E-mail, matrícula ou senha incorretos")

    minutos = 60 * 24 * 7 if dados.manterConectado else 60
    return {
        "access_token": criar_token(usuario["id"], minutos),
        "token_type": "bearer",
        "user": dados_publicos(usuario),
    }


@router.get("/me")
def meus_dados(usuario=Depends(usuario_atual)):
    return dados_publicos(usuario)