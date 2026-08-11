from services.pdf_memory import get_vector_db
from services.retriever import retrieve_chunks
from services.llm_service import llm


def pdf_agent(question):

    vector_db = get_vector_db()

    if vector_db is None:

        return "Please upload a PDF first."

    relevant_docs = retrieve_chunks(
        vector_db,
        question
    )

    context = "\n\n".join(
        doc.page_content
        for doc in relevant_docs
    )

    prompt = f"""
You are a PDF assistant.

Answer ONLY from the PDF.

Context

{context}

Question

{question}
"""

    response = llm.invoke(prompt)

    return response.content