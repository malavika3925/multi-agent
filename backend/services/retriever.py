def retrieve_chunks(vector_db, query):
    docs = vector_db.similarity_search(
        query,
        k=4
    )

    return docs