from services.llm_service import llm


def summary_agent(query):

    prompt = f"""
Summarize in Markdown.

Format

# Summary

## Main Points

- Point 1
- Point 2

## Conclusion

Question

{query}
"""


    response = llm.invoke(prompt)

    return response.content