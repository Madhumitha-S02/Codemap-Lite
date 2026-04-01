import ast


def parse_python(code: str):
    try:
        tree = ast.parse(code)

        functions = []

        for node in ast.walk(tree):
            if isinstance(node, ast.FunctionDef):
                functions.append({
                    "name": node.name,
                    "args": [arg.arg for arg in node.args.args]
                })

        return functions

    except Exception as e:
        print("Parse Error:", e)
        return []


def generate_flowchart(parsed):
    if not parsed:
        return "graph TD; A[Start] --> B[End];"

    func = parsed[0]

    return f"""
graph TD;
A[Start] --> B[Call {func['name']}];
B --> C[Return result];
"""