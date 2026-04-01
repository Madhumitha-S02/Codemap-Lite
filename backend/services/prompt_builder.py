def build_prompt(code: str, language: str, diagram: str) -> str:

    diagram_map = {
        "flowchart": "Use 'graph TD' for flowchart",
        "sequence": "Use 'sequenceDiagram'",
        "class": "Use 'classDiagram'",
        "dfd": "Use 'graph TD' and represent data flow between processes, entities, and data stores",
        "usecase": "Use 'graph TD' to represent actors and use cases",
        "block": "Use 'graph TD' to represent system blocks and connections"
    }

    diagram_instruction = diagram_map.get(diagram, "Use 'graph TD'")

    return f"""
You are a strict code-to-diagram generator.

Convert the given {language} code into a {diagram} diagram.

STRICT RULES:
- {diagram_instruction}
- Output ONLY valid Mermaid code
- DO NOT include explanations or sentences
- DO NOT include ``` or markdown
- ONLY use elements present in the code
- DO NOT invent names like Order, User, Item, etc
- If code is simple → diagram must be simple
- First line MUST be correct diagram keyword

--------------------------------

FLOWCHART RULES:
- Start with: graph TD;
- Use: A[Text] --> B[Text];
- Use decision nodes for if/else
- End every line with ;

--------------------------------

CLASS DIAGRAM RULES:
- Start with: classDiagram
- Use:
  class ClassName {{
    +method()
  }}
- Allowed relations:
  <|-- , *-- , o-- , -->
- DO NOT use invalid arrows like ->*, =>

--------------------------------

SEQUENCE DIAGRAM RULES:
- Start with: sequenceDiagram
- Use:
  A->>B: message
  B-->>A: response

--------------------------------

DFD RULES:
- Start with: graph TD;
- Represent:
  - External entities → [Entity]
  - Processes → (Process)
  - Data stores → [(Database)]
- Show data flow using --> arrows
- Keep it simple and logical

--------------------------------

USE CASE RULES:
- Start with: graph TD;
- Actors → [Actor]
- Use cases → (Use Case)
- Connect actors to use cases

--------------------------------

BLOCK DIAGRAM RULES:
- Start with: graph TD;
- Each block → [Block Name]
- Show connections between blocks using -->
- Keep structure clean and minimal

--------------------------------

IMPORTANT:
- Output must start directly with diagram code
- No text before or after
- No invalid symbols
- Keep syntax 100% valid for Mermaid

--------------------------------

Code:
{code}
"""