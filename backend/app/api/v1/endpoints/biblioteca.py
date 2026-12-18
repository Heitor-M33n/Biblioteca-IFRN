from fastapi import APIRouter, Depends, HTTPException, Response
from psycopg import Connection, IntegrityError
from pydantic import BaseModel

from app.core.database import get_db
from app.core.deps import exigir_admin

router = APIRouter(tags=["biblioteca"])


class Payload(BaseModel):
    nome: str = ...
    campus: str = ...
    endereco: str = ...
    telefone: int | None = None
    email: str | None = None
    horario: str | None = None


@router.get("/")
def listar(db: Connection = Depends(get_db)):
    with db.cursor() as cursor:
        cursor.execute("SELECT * FROM biblioteca ORDER BY id")
        return cursor.fetchall()


@router.get("/{item_id}")
def obter(item_id: int, db: Connection = Depends(get_db)):
    with db.cursor() as cursor:
        cursor.execute("SELECT * FROM biblioteca WHERE id = %s", (item_id,))
        row = cursor.fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail="Registro não encontrado")
    return row


@router.post("/", dependencies=[Depends(exigir_admin)], status_code=201)
def criar(payload: Payload, db: Connection = Depends(get_db)):
    data = payload.model_dump()
    try:
        with db.cursor() as cursor:
            cursor.execute(
                "INSERT INTO biblioteca (nome, campus, endereco, telefone, email, horario) VALUES (%s, %s, %s, %s, %s, %s) RETURNING *",
                (data.get("nome"), data.get("campus"), data.get("endereco"), data.get("telefone"), data.get("email"), data.get("horario"),),
            )
            row = cursor.fetchone()
        db.commit()
        return row
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=409, detail="Conflito de unicidade, enum inválido ou referência inexistente") from exc


@router.patch("/{item_id}", dependencies=[Depends(exigir_admin)])
def atualizar(item_id: int, payload: dict, db: Connection = Depends(get_db)):
    allowed = {"nome", "campus", "endereco", "telefone", "email", "horario"}
    changes = {key: value for key, value in payload.items() if key in allowed}
    if not changes:
        raise HTTPException(status_code=400, detail="Informe ao menos um campo válido")
    assignments = ", ".join(f"{key} = %s" for key in changes)
    try:
        with db.cursor() as cursor:
            cursor.execute(
                f"UPDATE biblioteca SET {assignments} WHERE id = %s RETURNING *",
                (*changes.values(), item_id),
            )
            row = cursor.fetchone()
        if row is None:
            db.rollback()
            raise HTTPException(status_code=404, detail="Registro não encontrado")
        db.commit()
        return row
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=409, detail="Conflito de unicidade, enum inválido ou referência inexistente") from exc


@router.delete("/{item_id}", dependencies=[Depends(exigir_admin)], status_code=204)
def excluir(item_id: int, db: Connection = Depends(get_db)):
    try:
        with db.cursor() as cursor:
            cursor.execute("DELETE FROM biblioteca WHERE id = %s", (item_id,))
            deleted = cursor.rowcount
        if not deleted:
            raise HTTPException(status_code=404, detail="Registro não encontrado")
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=409, detail="Registro referenciado por outros dados") from exc
    return Response(status_code=204)