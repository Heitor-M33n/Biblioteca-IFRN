"""backend/app/core/security.py — senhas e token JWT."""
import os
from datetime import datetime, timedelta, timezone

import bcrypt
import jwt
from dotenv import load_dotenv

load_dotenv()

SECRET_KEY = os.getenv("JWT_SECRET")
ALGORITHM = "HS256"

if not SECRET_KEY:
    raise RuntimeError("Defina JWT_SECRET no arquivo .env")


def gerar_hash(senha: str) -> str:
    return bcrypt.hashpw(senha.encode(), bcrypt.gensalt()).decode()


def verificar_senha(senha: str, senha_hash: str) -> bool:
    try:
        return bcrypt.checkpw(senha.encode(), senha_hash.encode())
    except ValueError:  # hash inválido, como os do seed
        return False


def criar_token(usuario_id: int, minutos: int = 60) -> str:
    expira = datetime.now(timezone.utc) + timedelta(minutes=minutos)
    # "sub" (dono do token) precisa ser texto
    return jwt.encode(
        {"sub": str(usuario_id), "exp": expira}, SECRET_KEY, algorithm=ALGORITHM
    )