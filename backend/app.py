from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from graph.workflow import app_graph

from routes.pdf_routes import router as pdf_router
from routes.chat_routes import router as chat_router

from database.database import engine, SessionLocal
from database.models import Base, Chat
from routes.ppt_routes import router as ppt_router
# -----------------------------
# FastAPI App
# -----------------------------
app = FastAPI(
    title="Multi-Agent AI Research Assistant"
)

# Create database tables
Base.metadata.create_all(bind=engine)

# -----------------------------
# CORS
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Register Routes
# -----------------------------
app.include_router(pdf_router)
app.include_router(chat_router)
app.include_router(ppt_router)
# -----------------------------
# Chat Memory
# -----------------------------
chat_history = []

# -----------------------------
# Home
# -----------------------------
@app.get("/")
def home():
    return {
        "message": "Multi-Agent AI Research Assistant"
    }

# -----------------------------
# Health Check
# -----------------------------
@app.get("/health")
def health():
    return {
        "status": "Backend Running"
    }

# -----------------------------
# Chat Endpoint
# -----------------------------
@app.get("/chat")
def chat(query: str):

    global chat_history

    # Keep last 6 messages
    history = "\n".join(chat_history[-6:])

    full_query = f"""
You are having a conversation with the user.

Previous Conversation:

{history}

Current Question:

{query}

Answer naturally using previous conversation if needed.
"""

    result = app_graph.invoke(
        {
            "query": full_query,
            "history": chat_history
        }
    )

    answer = result["response"]

    chat_history.append(f"User: {query}")
    chat_history.append(f"Assistant: {answer}")

    db = SessionLocal()

    chat = Chat(
        question=query,
        answer=answer
    )

    db.add(chat)
    db.commit()
    db.close()

    return {
    "response": answer,
    "status": result.get("status", [])
}
# -----------------------------
# Chat History
# -----------------------------
@app.get("/history")
def history():

    db = SessionLocal()

    chats = db.query(Chat).all()

    data = []

    for chat in chats:
        data.append(
            {
                "id": chat.id,
                "question": chat.question,
                "answer": chat.answer
            }
        )

    db.close()

    return data

# -----------------------------
# Clear History
# -----------------------------
@app.delete("/history")
def clear_history():

    global chat_history

    chat_history = []

    db = SessionLocal()

    db.query(Chat).delete()

    db.commit()
    db.close()

    return {
        "message": "History Cleared Successfully"
    }