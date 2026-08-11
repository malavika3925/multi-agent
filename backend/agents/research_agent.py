import time

from services.search_service import search_web
from services.llm_service import llm


def research_agent(query):

    print("\n========== RESEARCH AGENT ==========")
    print("Step 1: Research Agent Started")

    # -------------------------
    # Tavily Search
    # -------------------------
    start = time.time()

    search_results = search_web(query)

    print(f"Step 2: Tavily finished in {time.time() - start:.2f} seconds")

    context = ""
    citations = []

    results = search_results.get("results", [])

    for item in results:

        title = item.get("title", "")
        content = item.get("content", "")
        url = item.get("url", "")

        context += f"""
Title:
{title}

Content:
{content}

"""

        if url:
            citations.append(url)

    # -------------------------
    # Gemini
    # -------------------------
    print("Step 3: Calling Gemini...")

    prompt = f"""
You are an expert researcher.

Answer using ONLY the context below.

Return Markdown.

# Title

## Introduction

## Explanation

## Key Points

- Point 1
- Point 2
- Point 3

## Conclusion

Context

{context}

Question

{query}
"""

    start = time.time()

    answer = llm.invoke(prompt)

    print(f"Step 4: Gemini finished in {time.time() - start:.2f} seconds")

    if hasattr(answer, "content"):
        answer = answer.content

    print("Step 5: Returning Answer")
    print("====================================\n")

    return {
        "response": answer,
        "citations": citations
    }