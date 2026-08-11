from typing import TypedDict, List


class AgentState(TypedDict):

    query: str
    history: List[str]
    agent: str

    response: str
    citations: List[str]

    status: List[str]

    ppt_path: str