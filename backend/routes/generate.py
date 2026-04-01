from fastapi import APIRouter
from models.request_model import GenerateRequest
from services.prompt_builder import build_prompt
from services.llm_service import generate_mermaid

# ✅ NEW IMPORT
from utils.code_parser import parse_python, generate_flowchart

router = APIRouter()

@router.post("/generate")
def generate_diagram(req: GenerateRequest):

    # 🔥 Python + Flowchart → use parser (NO AI)
    if req.language == "python" and req.diagram == "flowchart":
        parsed = parse_python(req.code)
        mermaid_code = generate_flowchart(parsed)

    # 🔥 All other cases → use AI
    else:
        prompt = build_prompt(req.code, req.language, req.diagram)
        mermaid_code = generate_mermaid(prompt)

    return {
        "diagram": mermaid_code
    }