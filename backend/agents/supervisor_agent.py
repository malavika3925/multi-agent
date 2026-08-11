from services.llm_service import llm


def supervisor_agent(query):

    prompt = f"""
You are a supervisor for a Multi-Agent AI system.

Available agents:

research
code
pdf
summary
ppt

Rules:
- If the user asks to create a presentation, PowerPoint, PPT, or slides, return **ppt**.
- Return ONLY one word.
- Do not explain.
- Do not use punctuation.

Question:
{query}
"""

    response = llm.invoke(prompt)

    agent = response.content.strip().lower()

    if "research" in agent:
        return "research"

    elif "code" in agent:
        return "code"

    elif "pdf" in agent:
        return "pdf"

    elif "summary" in agent:
        return "summary"

    elif "ppt" in agent:
        return "ppt"

    return "research"