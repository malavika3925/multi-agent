from langchain_community.vectorstores import FAISS
from services.embedding_service import embeddings

def create_vector_store(chunks):
    vector_db = FAISS.from_documents(
        chunks,
        embeddings
    )

    return vector_db