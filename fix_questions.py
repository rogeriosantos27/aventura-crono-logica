import re

with open('src/utils/questionGenerator.ts', 'r', encoding='utf-8') as f:
    lines = f.readlines()

new_lines = []
for line in lines:
    if "hash: string;" in line:
        new_lines.append(line)
        new_lines.append("  explanation: string;\n")
    elif "let answer = 0;" in line:
        new_lines.append(line)
        new_lines.append("    let explanation = '';\n")
    elif "answer = " in line and "break;" not in line and "const " not in line and "question =" not in line:
        new_lines.append(line)
        # simplistic fallback, we will just use a generic logic string or if we want we can do more
        # let's write a generic explainer for now:
        pass
    elif "question = { text, answer, theme: selectedTheme, hash" in line:
        new_lines.append(line.replace("hash }", "hash, explanation: explanation || `A resposta correta é ${answer}. Tente pensar na lógica dos números apresentados no problema.` }"))
    elif "question = {" in line and "text:" in "".join(lines) and "Falha temporal" in "".join(lines):
        pass # Handle fallback later
    else:
        new_lines.append(line)

with open('src/utils/questionGenerator.ts', 'w', encoding='utf-8') as f:
    f.writelines(new_lines)
