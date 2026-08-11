from fastapi import APIRouter, UploadFile, File, Form
import shutil
import os

from services.pdf_service import load_pdf
from services.text_splitter_service import split_documents
from services.vector_store import create_vector_store
from services.pdf_memory import set_vector_db
from agents.pdf_agent import pdf_agent

router = APIRouter()

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# -------------------------
# Upload PDF
# -------------------------
@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):

    pdf_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(pdf_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    documents = load_pdf(pdf_path)

    chunks = split_documents(documents)

    vector_db = create_vector_store(chunks)

    set_vector_db(vector_db)

    return {
        "message": "PDF uploaded successfully."
    }


# -------------------------
# Ask Questions from PDF
# -------------------------
@router.post("/ask-pdf")
async def ask_pdf(
    question: str = Form(...)
):

    answer = pdf_agent(question)

    return {
        "answer": answer
    }