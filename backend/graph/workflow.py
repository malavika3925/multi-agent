from langgraph.graph import StateGraph, END

from graph.state import AgentState
from graph.nodes import (
    supervisor_node,
    research_node,
    code_node,
    pdf_node,
    summary_node,
    citation_node,
    ppt_node,
    route_agent
)

workflow = StateGraph(AgentState)

workflow.add_node("supervisor", supervisor_node)
workflow.add_node("research", research_node)
workflow.add_node("code", code_node)
workflow.add_node("pdf", pdf_node)
workflow.add_node("summary", summary_node)
workflow.add_node("citation", citation_node)
workflow.add_node("ppt", ppt_node)
workflow.set_entry_point("supervisor")

workflow.add_conditional_edges(
    "supervisor",
    route_agent,
    {
        "research": "research",
        "code": "code",
        "pdf": "pdf",
        "summary": "summary",
        "ppt": "ppt"
    }
)

workflow.add_edge("summary", END)

workflow.add_edge("research", END)
workflow.add_edge("code", END)
workflow.add_edge("pdf", END)
workflow.add_edge("citation", END)
workflow.add_edge("ppt", END)

app_graph = workflow.compile()