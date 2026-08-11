from services.search_service import search_web
from services.llm_service import llm


def citation_agent(query):

    search = search_web(query)

    prompt = f"""
Return Markdown.

# References

- Website 1
- Website 2
- Website 3

Data

{search}
"""

    response = llm.invoke(prompt)

    return response.content