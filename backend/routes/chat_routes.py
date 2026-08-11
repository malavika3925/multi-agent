from fastapi import APIRouter
from fastapi.responses import StreamingResponse
import time

from graph.workflow import app_graph

router = APIRouter()

chat_history = []


@router.get("/chat")
def chat(query: str):

    global chat_history

    history = "\n".join(chat_history[-6:])

    full_query = f"""
Conversation History

{history}

Current Question

{query}
"""

    result = app_graph.invoke(
        {
            "query": full_query,
            "history": chat_history
        }
    )

    answer = result.get("response", "No response generated.")
    citations = result.get("citations", [])
    status = result.get("status", [])

    chat_history.append(f"User: {query}")
    chat_history.append(f"Assistant: {answer}")

    return {
        "response": answer,
        "citations": citations,
        "status": status
    }

def generate_response(query):

    print("STREAM STARTED")

    result = app_graph.invoke(
        {
            "query": query,
            "history": chat_history
        }
    )

    print("GRAPH FINISHED")

    answer = result.get("response", "")

    print("ANSWER:", answer)

    for word in str(answer).split():
        print(word)
        yield word + " "
        time.sleep(0.02)

    print("STREAM ENDED")


@router.get("/stream")
def stream(query: str):

    return StreamingResponse(
        generate_response(query),
        media_type="text/plain"
    )