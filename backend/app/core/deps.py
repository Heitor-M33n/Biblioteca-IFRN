"""backend/app/core/deps.py — dependências que protegem as rotas."""
import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from psycopg import Connection

from app.core.database import get_db
from app.core.security import ALGORITHM, SECRET_KEY

bearer = HTTPBearer()


def usuario_atual(
    credenciais: HTTPAuthorizationCredentials = Depends(bearer),
    db: Connection = Depends(get_db),
):
    try:
        dados = jwt.decode(credenciais.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        usuario_id = int(dados["sub"])
    except (jwt.InvalidTokenError, KeyError, ValueError):
        raise HTTPException(status_code=401, detail="Token inválido ou expirado")

    # o tipo vem do banco, não do token: se o usuário deixar de ser admin, perde o acesso na hora
    with db.cursor() as cursor:
        cursor.execute(
            "SELECT id, nome, email, tipo FROM usuario WHERE id = %s", (usuario_id,)
        )
        usuario = cursor.fetchone()
    if usuario is None:
        raise HTTPException(status_code=401, detail="Usuário não encontrado")
    return usuario


def exigir_admin(usuario=Depends(usuario_atual)):
    if usuario["tipo"] != "administrador":
        raise HTTPException(status_code=403, detail="Acesso restrito a administradores")
    return usuario