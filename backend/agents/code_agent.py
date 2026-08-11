from services.llm_service import llm

def code_agent(query):

    prompt = f"""
You are an expert software engineer.

Return ONLY markdown.

Example:

# Problem

...

# Algorithm

...

# Python Code

```python
print("Hello")

{query}
"""

    response = llm.invoke(prompt)

    return response.content