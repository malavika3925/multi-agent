vector_db = None


def set_vector_db(db):
    global vector_db
    vector_db = db


def get_vector_db():
    return vector_db