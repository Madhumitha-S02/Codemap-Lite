from fastapi import APIRouter
from fastapi.responses import FileResponse
import uuid
import subprocess

router = APIRouter()

@router.post("/download")
def download_diagram(mermaid_code: str, format: str = "png"):
    file_id = str(uuid.uuid4())

    input_file = f"{file_id}.mmd"
    output_file = f"{file_id}.{format}"

    with open(input_file, "w") as f:
        f.write(mermaid_code)

    subprocess.run([
        "mmdc",
        "-i", input_file,
        "-o", output_file
    ])

    return FileResponse(output_file, media_type="image/png", filename=output_file)