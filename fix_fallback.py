with open('src/utils/questionGenerator.ts', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace(
    "const hash = `fallback-${Date.now()}`;\n      text: `Falha temporal", 
    "const hash = `fallback-${Date.now()}`;\n    question = {\n      text: `Falha temporal"
)

with open('src/utils/questionGenerator.ts', 'w', encoding='utf-8') as f:
    f.write(content)
