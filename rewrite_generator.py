import re

with open('src/utils/questionGenerator.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix no(a), o(a), ele(a), Quantos(as)
replacements = {
    "no(a) ${place}": "em: ${place}",
    "para o(a) ${place}": "para: ${place}",
    "do(a) ${place}": "de: ${place}",
    "o(a) ${place}": "este local (${place})",
    "Quantos(as) ${item}": "Qual a quantidade de ${item}",
    "Com quantos(as) ${item}": "Com qual quantidade de ${item}",
    "ele(a)": "ele",
    "o(a) ${pos}º": "o ${pos}º",
    "Quantos(as)": "Quantos",
    "Quantos(as) ${item} havia": "Qual era a quantidade de ${item}",
    "um(a)": "um",
    
    # Specific rewrites to sound better
    "em: ${place}": "no local chamado ${place}",
    "de: ${place}": "do local ${place}",
    "para: ${place}": "para o local ${place}",
    "Qual a quantidade de ${item} havia": "Qual era o total de ${item}",
    
    "Quantas unidades de ${item} ${name1} tem agora?": "Qual o total de ${item} que ${name1} tem agora?",
}

for k, v in replacements.items():
    content = content.replace(k, v)

# Let's do some regex replacements for any remaining (a) or (o)
content = re.sub(r'Quantos\(as\)\s*\$\{item\}', 'Qual a quantidade de ${item}', content)
content = re.sub(r'quantos\(as\)\s*\$\{item\}', 'qual a quantidade de ${item}', content)
content = re.sub(r'ele\(a\)', 'o personagem', content)
content = re.sub(r'o\(a\)', 'o', content)
content = re.sub(r'no\(a\)', 'no', content)
content = re.sub(r'do\(a\)', 'do', content)

with open('src/utils/questionGenerator.ts', 'w', encoding='utf-8') as f:
    f.write(content)
