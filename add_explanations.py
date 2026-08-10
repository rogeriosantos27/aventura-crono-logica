import re

def process_case(match):
    body = match.group(0)
    # Extract the logic to form an explanation
    # For now, just add a generic explanation that tells the exact operation.
    return body

with open('src/utils/questionGenerator.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# I will replace specific answer lines with answer + explanation
replacements = {
    "answer = a + b;": "answer = a + b;\n        explanation = `Você precisava somar as quantidades: ${a} + ${b} = ${answer}.`;",
    "answer = a - b;": "answer = a - b;\n        explanation = `Você precisava subtrair: ${a} - ${b} = ${answer}.`;",
    "answer = a;": "answer = a;\n        explanation = `Como cada espaço recebe 1 item, a resposta é o próprio número de espaços: ${answer}.`;",
    "answer = seq[3];": "answer = seq[3];\n        explanation = `A sequência está aumentando de ${step} em ${step}. Logo, ${seq[2]} + ${step} = ${answer}.`;",
    "answer = today + days;": "answer = today + days;\n        explanation = `Basta somar os dias: ${today} + ${days} = ${answer}.`;",
    "answer = qty * vocab.animalLegs;": "answer = qty * vocab.animalLegs;\n        explanation = `Multiplicando os ${qty} animais pelas ${vocab.animalLegs} pernas de cada um, temos ${qty} x ${vocab.animalLegs} = ${answer}.`;",
    "answer = total - gone;": "answer = total - gone;\n        explanation = `Subtraindo os que fugiram (${gone}) do total (${total}), sobram ${answer}.`;",
    "answer = half;": "answer = half;\n        explanation = `A metade de ${total} é ${total} dividido por 2, que é igual a ${answer}.`;",
    "answer = pos - 1;": "answer = pos - 1;\n        explanation = `Se a pessoa está na posição ${pos}, subtraindo ela mesma (-1), sobram ${answer} pessoas na frente.`;",
    "answer = val * 2;": "answer = val * 2;\n        explanation = `O dobro significa multiplicar por 2: ${val} x 2 = ${answer}.`;",
    
    "answer = a * b;": "answer = a * b;\n        explanation = `Multiplique o número de recipientes pela quantidade em cada um: ${a} x ${b} = ${answer}.`;",
    "answer = ans;": "answer = ans;\n        explanation = `Divida o total pelo número de pessoas: ${a} ÷ ${b} = ${answer}.`;",
    "answer = front + back + 1;": "answer = front + back + 1;\n        explanation = `Some as pessoas na frente (${front}), as pessoas atrás (${back}) e a própria pessoa (1), totalizando ${answer}.`;",
    "answer = num / 4;": "answer = num / 4;\n        explanation = `A metade da metade é o mesmo que dividir por 4: ${num} ÷ 4 = ${answer}.`;",
    "answer = notes * val;": "answer = notes * val;\n        explanation = `Multiplicando os ${notes} pacotes pelo valor de cada um (${val}), temos ${answer}.`;",
    "answer = Math.ceil(x / y);": "answer = Math.ceil(x / y);\n        explanation = `Dividindo ${x} passageiros por ${y} vagas, obtemos ${x/y}. Arredondando para cima, precisamos de ${answer} veículos.`;",
    "answer = diff / 2;": "answer = diff / 2;\n        explanation = `A diferença é ${diff}. Para igualar, precisamos transferir a metade dessa diferença, ou seja, ${answer}.`;",
    "answer = 3;": "answer = 3;\n        explanation = `O padrão repete (1, 2, 3). O próximo número da sequência após 1 e 2 é sempre 3.`;",
    "answer = age2 + years;": "answer = age2 + years;\n        explanation = `Basta somar os anos que se passaram à idade atual: ${age2} + ${years} = ${answer}.`;",
    
    "answer = dist1 * mult;": "answer = dist1 * mult;\n        explanation = `Se o tempo aumentou ${mult} vezes, a quantidade também multiplica por ${mult}: ${dist1} x ${mult} = ${answer}.`;",
    "answer = next;": "answer = next;\n        explanation = `Na sequência, cada número é a soma dos dois anteriores. Assim, chegamos ao número ${answer}.`;",
    "answer = total;": "answer = total;\n        explanation = `Se uma parte pegou a metade, o restante (${X} + ${Y} = ${X+Y}) é a outra metade. O total é o dobro, ${answer}.`;",
    "answer = age2;": "answer = age2;\n        explanation = `Analisando a diferença de idade, descobre-se que a idade atual é ${answer}.`;",
    "answer = qty;": "answer = qty;\n        explanation = `Se aumentamos os construtores e o trabalho na mesma proporção, o tempo necessário continua o mesmo: ${answer} dias.`;",
    "answer = days;": "answer = days;\n        explanation = `Subindo ${climb}m e escorregando ${slide}m, o avanço diário é ${climb-slide}m. Serão necessários ${answer} dias para alcançar o topo.`;",
    "answer = mid + 1;": "answer = mid + 1;\n        explanation = `A soma de três consecutivos dividida por 3 dá o número do meio (${mid}). O maior é esse número mais 1, ou seja, ${answer}.`;",
    "answer = B + A + A;": "answer = B + A + A;\n        explanation = `Substituindo as letras por valores: B (${B}) + A (${A}) + A (${A}) resulta em ${answer}.`;",
    
    "answer = valX;": "answer = valX;\n        explanation = `Montando a equação, descobrimos que o pacote normal custa ${answer}.`;",
    "answer = shirts * pants * shoes;": "answer = shirts * pants * shoes;\n        explanation = `Multiplicando as opções (${shirts} trajes, ${pants} calças e ${shoes} calçados), temos ${answer} combinações.`;",
    "answer = mach;": "answer = mach;\n        explanation = `A taxa de produção por máquina é 1 item a cada ${mach} minutos. Logo, mais máquinas fabricam mais itens no mesmo tempo de ${answer} minutos.`;",
    "answer = 20;": "answer = 20;\n        explanation = `Os noves aparecem nas unidades (9, 19...) e na família do 90 (90, 91...), somando um total de ${answer} vezes.`;",
    "answer = (hours * (hours + 1)) / 2;": "answer = (hours * (hours + 1)) / 2;\n        explanation = `Usando a soma de uma Progressão Aritmética de 1 a ${hours}, temos (1 + ${hours}) * ${hours} / 2 = ${answer}.`;",
    "answer = x - 2;": "answer = x - 2;\n        explanation = `O número do meio é a soma dividida por 3, que é ${x}. Sendo pares consecutivos, o menor é ${x} - 2 = ${answer}.`;",
    "answer = (n * (n - 1)) / 2;": "answer = (n * (n - 1)) / 2;\n        explanation = `Usando a fórmula de combinação, (${n} x (${n} - 1)) / 2 = ${answer} apertos de mão.`;",
}

for k, v in replacements.items():
    content = content.replace(k, v)

# Update fallback question as well
content = content.replace("hash\n    };", "hash,\n      explanation: `A soma de ${A} + ${B} é ${A+B}.`\n    };")

with open('src/utils/questionGenerator.ts', 'w', encoding='utf-8') as f:
    f.write(content)

