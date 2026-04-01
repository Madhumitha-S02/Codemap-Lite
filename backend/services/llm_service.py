from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))


def clean_mermaid_output(content: str) -> str:
    """
    Cleans LLM output to ensure valid Mermaid syntax
    """

    if not content:
        return "graph TD; A[Error] --> B[Empty response];"

    content = content.strip()

    #  Remove markdown blocks
    content = content.replace("```mermaid", "").replace("```", "").strip()

   
    keywords = ["classDiagram", "graph TD", "sequenceDiagram"]

    for key in keywords:
        if key in content:
            content = key + content.split(key, 1)[1]
            break

    #  Fix common invalid patterns
    content = content.replace("->*", "*--")   # invalid class arrow
    content = content.replace("=>", "-->")    # invalid arrow
    content = content.replace("->>", "-->")   # normalize arrows

    return content.strip()


def generate_mermaid(prompt: str) -> str:
    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You generate ONLY valid Mermaid diagrams.\n"
                        "Do NOT include explanations.\n"
                        "Do NOT use markdown.\n"
                        "Output must start with: graph TD OR classDiagram OR sequenceDiagram.\n"
                        "Use only valid Mermaid syntax."
                    )
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        raw_output = response.choices[0].message.content

        #  CLEAN OUTPUT BEFORE RETURNING
        cleaned_output = clean_mermaid_output(raw_output)

        return cleaned_output

    except Exception as e:
        print("LLM Error:", e)

        # Safe fallback diagram
        return "graph TD; A[Error] --> B[Model failed];"