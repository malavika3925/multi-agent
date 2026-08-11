import json

from services.llm_service import llm
from services.ppt_service import create_ppt


def ppt_agent(query):

    prompt = f"""
You are an expert presentation creator.

Create a professional PowerPoint presentation.

Topic:
{query}

Return ONLY valid JSON.

Example:

{{
    "topic":"Artificial Intelligence",
    "slides":[
        {{
            "title":"Introduction",
            "content":[
                "Definition",
                "History",
                "Importance"
            ]
        }},
        {{
            "title":"Applications",
            "content":[
                "Healthcare",
                "Education",
                "Finance"
            ]
        }},
        {{
            "title":"Advantages",
            "content":[
                "Automation",
                "Accuracy",
                "Speed"
            ]
        }},
        {{
            "title":"Conclusion",
            "content":[
                "Summary",
                "Future Scope"
            ]
        }}
    ]
}}

Return ONLY JSON.
"""

    response = llm.invoke(prompt)

    if hasattr(response, "content"):
        response = response.content

    try:

        data = json.loads(response)

    except Exception:

        # Fallback presentation
        data = {
            "topic": query,
            "slides": [
                {
                    "title": "Introduction",
                    "content": [
                        "Overview",
                        "Definition",
                        "Importance"
                    ]
                },
                {
                    "title": "Conclusion",
                    "content": [
                        "Summary",
                        "Future Scope"
                    ]
                }
            ]
        }

    ppt_path = create_ppt(
        data["topic"],
        data["slides"]
    )

    return ppt_path