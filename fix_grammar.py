import re

with open('src/utils/questionGenerator.ts', 'r', encoding='utf-8') as f:
    content = f.read()

replacements = {
    "Qual a quantidade de ${item} sobraram?": "Qual a quantidade de ${item} que sobrou?",
    "Quantos ficaram?": "Quantos restaram?",
    "Quantas pessoas tem na fila ao todo?": "Quantas pessoas há na fila ao todo?",
    "Qual era a quantidade de ${item}": "Qual era a quantidade de ${item} que",
    "Qual a quantidade de ${item} que havia no total?": "Qual era a quantidade total de ${item}?",
}

for k, v in replacements.items():
    content = content.replace(k, v)

# Fix any stray `(a)` or `(o)` that might have survived or been missed, though they shouldn't exist.
# Let's check `ele(a)` -> we replaced with `o personagem` or `ele`
# Wait, what if we have `o(a) ${place}` still somewhere?
content = content.replace("o(a)", "o")
content = content.replace("no(a)", "no")
content = content.replace("do(a)", "do")

with open('src/utils/questionGenerator.ts', 'w', encoding='utf-8') as f:
    f.write(content)
