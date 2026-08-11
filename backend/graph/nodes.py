from agents.supervisor_agent import supervisor_agent
from agents.research_agent import research_agent
from agents.code_agent import code_agent
from agents.pdf_agent import pdf_agent
from agents.summary_agent import summary_agent
from agents.citation_agent import citation_agent
from agents.ppt_agent import ppt_agent

def supervisor_node(state):

    agent = supervisor_agent(state["query"])

    return {
        "agent": agent,
        "status": [f"🟢 Supervisor selected {agent}"]
    }


def research_node(state):

    result = research_agent(state["query"])

    status = state.get("status", [])
    status.append("🟢 Research Agent Finished")

    return {
        "response": result["response"],
        "citations": result["citations"],
        "status": status
    }


def code_node(state):

    answer = code_agent(state["query"])

    status = state.get("status", [])
    status.append("🟢 Code Agent Finished")

    return {
        "response": answer,
        "citations": [],
        "status": status
    }


def pdf_node(state):

    answer = pdf_agent(state["query"])

    status = state.get("status", [])
    status.append("🟢 PDF Agent Finished")

    return {
        "response": answer,
        "citations": [],
        "status": status
    }


def summary_node(state):

    answer = summary_agent(state["query"])

    status = state.get("status", [])
    status.append("🟢 Summary Agent Finished")

    return {
        "response": answer,
        "citations": [],
        "status": status
    }


def citation_node(state):

    cites = citation_agent(state["query"])

    status = state.get("status", [])
    status.append("🟢 Citation Agent Finished")

    return {
        "citations": cites,
        "status": status
    }

def ppt_node(state):

    ppt_path = ppt_agent(state["query"])

    status = state.get("status", [])
    status.append("🟢 PPT Agent Finished")

    return {
        "response": "✅ PowerPoint generated successfully.",
        "ppt_path": ppt_path,
        "status": status
    }

def route_agent(state):
    return state["agent"]