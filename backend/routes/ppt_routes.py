from fastapi import APIRouter
from fastapi.responses import FileResponse

from agents.ppt_agent import ppt_agent

router = APIRouter()


@router.get("/generate-ppt")
def generate_ppt(query: str):

    ppt_path = ppt_agent(query)

    return FileResponse(
        path=ppt_path,
        media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
        filename="AI_Presentation.pptx"
    )