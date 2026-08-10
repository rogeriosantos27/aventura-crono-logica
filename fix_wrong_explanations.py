import re

with open('src/utils/questionGenerator.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix case 308 explanation
# The problem is `Qual o número mínimo de luvas...` 
# answer = 3
# explanation should be about the Pigeonhole Principle.
content = content.replace("explanation = `O padrão repete (1, 2, 3). O próximo número da sequência após 1 e 2 é sempre 3.`;", "explanation = `Temos apenas duas cores. Se você pegar 3 luvas, pelo Princípio da Casa dos Pombos, pelo menos duas devem ser da mesma cor.`;")
# Oh wait, we need to restore 209
# Let's find case 209
# text = `As luzes do local ${place} piscam no padrão de cores (1-Vermelho, 2-Azul, 3-Verde): ${seq.join(', ')}... Qual será a próxima luz (número)?`;

# Let's just fix the whole case 209
case209 = """      case 209: {
        const seq = [1, 2, 3, 1, 2, 3, 1, 2];
        text = `As luzes do local ${place} piscam no padrão de cores (1-Vermelho, 2-Azul, 3-Verde): ${seq.join(', ')}... Qual será a próxima luz (número)?`;
        answer = 3;
        explanation = `O padrão repete (1, 2, 3). O próximo número da sequência após 1 e 2 é sempre 3.`;
        break;
      }"""

# Actually it's easier to just do regex replacement for the specific case block
def replace_case_explanation(case_num, new_exp):
    global content
    pattern = r'(case ' + str(case_num) + r': \{.*?)explanation = `.*?`;'
    replacement = r'\1explanation = `' + new_exp + r'`;'
    content = re.sub(pattern, replacement, content, flags=re.DOTALL)

replace_case_explanation(209, 'O padrão repete (1, 2, 3). O próximo número da sequência após 1 e 2 é sempre 3.')
replace_case_explanation(308, 'Temos apenas duas cores. Se você pegar 3 luvas, pelo Princípio da Casa dos Pombos, pelo menos duas devem ser da mesma cor.')

# Now for answer = next;
replace_case_explanation(302, 'A sequência é de Fibonacci: cada número é a soma dos dois anteriores. Logo, a resposta é ${answer}.')
replace_case_explanation(307, 'A sequência é formada pelos quadrados perfeitos consecutivos. O próximo é ${start+4}² = ${answer}.')
replace_case_explanation(403, 'A sequência é uma Progressão Geométrica multiplicada por ${mult}. O próximo valor é ${answer}.')
replace_case_explanation(404, 'A sequência é formada por números primos consecutivos. O número primo seguinte é ${answer}.')
replace_case_explanation(410, 'A sequência é formada por cubos perfeitos consecutivos. O próximo cubo é ${n+3}³ = ${answer}.')

with open('src/utils/questionGenerator.ts', 'w', encoding='utf-8') as f:
    f.write(content)
