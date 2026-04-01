from pydantic import BaseModel

class GenerateRequest(BaseModel):
    code: str
    language: str  
    diagram: str    