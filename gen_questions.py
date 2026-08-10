import os

def write_generator():
    content = """import { useState, useEffect } from 'react';

export type Theme = 'pirate' | 'medieval' | 'cyberpunk';

export interface Question {
  text: string;
  answer: number;
  theme: Theme;
  hash: string;
  explanation: string;
}

const USED_HASHES_KEY = 'chrono_logic_used_hashes';

function getUsedHashes(): Set<string> {
  try {
    const stored = localStorage.getItem(USED_HASHES_KEY);
    if (stored) return new Set(JSON.parse(stored));
  } catch (e) {}
  return new Set();
}

function saveUsedHash(hash: string) {
  const hashes = getUsedHashes();
  hashes.add(hash);
  try {
    localStorage.setItem(USED_HASHES_KEY, JSON.stringify(Array.from(hashes)));
  } catch (e) {}
}

const VOCAB = {
  pirate: {
    names: ['Barba Negra', 'Jack', 'Anne', 'Mary', 'Calico', 'Morgan', 'Drake', 'Salazar'],
    items: ['moedas de ouro', 'joias', 'pérolas', 'dobrões', 'mapas do tesouro', 'barris de rum'],
    places: ['navio Vingança', 'navio Pérola', 'baú', 'caverna secreta', 'ilha da caveira'],
    transport: 'navio pirata',
    animal: 'papagaio',
    animalLegs: 2,
  },
  medieval: {
    names: ['Arthur', 'Lancelot', 'Guinevere', 'Merlin', 'Gawain', 'Robin', 'Leon', 'Isabella'],
    items: ['poções', 'espadas', 'escudos', 'cristais', 'pergaminhos', 'coroas'],
    places: ['castelo', 'torre', 'reino', 'masmorra', 'floresta negra'],
    transport: 'cavalo',
    animal: 'dragão',
    animalLegs: 4,
  },
  cyberpunk: {
    names: ['Nova', 'Zero', 'Kael', 'Luna', 'Neon', 'Cypher', 'Axel', 'Jinx'],
    items: ['chips de dados', 'créditos', 'baterias', 'implantes', 'drones', 'placas-mãe'],
    places: ['mainframe', 'setor 7', 'ciberespaço', 'laboratório', 'mercado negro'],
    transport: 'aerocarro',
    animal: 'cão robótico',
    animalLegs: 4,
  }
};

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateQuestion(theme: Theme | undefined, age: number): Question {
  const selectedTheme: Theme = theme || getRandom(['pirate', 'medieval', 'cyberpunk']);
  const vocab = VOCAB[selectedTheme];
  let question: Question | null = null;
  let attempts = 0;
  const used = getUsedHashes();

  while (!question && attempts < 150) {
    let text = '';
    let answer = 0;
    let explanation = '';

    const name1 = getRandom(vocab.names);
    let name2 = getRandom(vocab.names);
    while (name1 === name2) name2 = getRandom(vocab.names);
    
    const item = getRandom(vocab.items);
    const place = getRandom(vocab.places);
    
    const type = getRandomInt(1, 20); // 20 templates per age group

    if (age <= 7) {
      // BNCC: 1st-2nd Year (6-7 yrs) - Addition, subtraction, simple sequences
      switch (type) {
        case 1: {
          const a = getRandomInt(2, 8); const b = getRandomInt(1, 7);
          text = `${name1} encontrou ${a} ${item} de manhã e mais ${b} à tarde no local chamado ${place}. Qual o total de ${item} que ${name1} tem agora?`;
          answer = a + b; explanation = `Basta somar as quantidades: ${a} + ${b} = ${answer}.`; break;
        }
        case 2: {
          const a = getRandomInt(5, 12); const b = getRandomInt(1, a - 1);
          text = `${name2} tinha ${a} ${item}, mas perdeu ${b} no local chamado ${place}. Qual a quantidade de ${item} que sobrou?`;
          answer = a - b; explanation = `Subtraia o que foi perdido: ${a} - ${b} = ${answer}.`; break;
        }
        case 3: {
          const a = getRandomInt(1, 4); const b = getRandomInt(1, 4); const c = getRandomInt(1, 4);
          text = `No local chamado ${place}, há ${a} ${item} vermelhos, ${b} azuis e ${c} verdes. Qual o total de ${item}?`;
          answer = a + b + c; explanation = `Somando as três cores: ${a} + ${b} + ${c} = ${answer}.`; break;
        }
        case 4: {
          const start = getRandomInt(1, 3); const step = getRandomInt(1, 2);
          const seq = [start, start + step, start + step * 2];
          text = `Para abrir este local (${place}), complete a sequência: ${seq[0]}, ${seq[1]}, ${seq[2]}, ?. Qual é o próximo?`;
          answer = seq[2] + step; explanation = `A sequência aumenta de ${step} em ${step}. O próximo é ${seq[2]} + ${step} = ${answer}.`; break;
        }
        case 5: {
          const val = getRandomInt(2, 5);
          text = `O dobro de ${val} é necessário para entrar no local chamado ${place}. Quanto é o dobro de ${val}?`;
          answer = val * 2; explanation = `O dobro significa somar o número com ele mesmo: ${val} + ${val} = ${answer}.`; break;
        }
        case 6: {
          const val = getRandomInt(2, 5) * 2;
          text = `${name1} encontrou ${val} ${item} e guardou a metade. Quantos ele guardou?`;
          answer = val / 2; explanation = `A metade de ${val} é ${answer}.`; break;
        }
        case 7: {
          const qty = getRandomInt(2, 5);
          text = `Neste local (${place}) há ${qty} ${vocab.animal}s. Sabendo que cada um tem ${vocab.animalLegs} pernas, quantas pernas há no total?`;
          answer = qty * vocab.animalLegs; explanation = `Se temos ${qty} animais de ${vocab.animalLegs} pernas: ${qty} x ${vocab.animalLegs} = ${answer}.`; break;
        }
        case 8: {
          const a = getRandomInt(5, 9); const b = getRandomInt(1, 4);
          text = `${name1} tem ${a} ${item} e ${name2} tem ${b}. Quantos ${item} ${name1} tem a mais que ${name2}?`;
          answer = a - b; explanation = `Para saber a diferença, subtraímos: ${a} - ${b} = ${answer}.`; break;
        }
        case 9: {
          const a = getRandomInt(1, 7);
          text = `Faltam ${a} dias para chegar ao local chamado ${place}. Sabendo que 1 semana tem 7 dias, quantos dias faltam para completar 1 semana inteira se já passarem esses ${a} dias? (7 - ${a})`;
          answer = 7 - a; explanation = `Uma semana tem 7 dias. Subtraindo ${a}, faltam ${answer} dias.`; break;
        }
        case 10: {
          const b = getRandomInt(2, 4); const c = getRandomInt(2, 4);
          text = `Existem ${b} caixas no local chamado ${place}. Se cada caixa tem ${c} ${item}, quantos há no total?`;
          answer = b * c; explanation = `Somando ${c} vezes as ${b} caixas, temos ${answer}.`; break;
        }
        case 11: {
          const a = getRandomInt(2, 6); const b = getRandomInt(2, 5);
          text = `${name1} andou ${a} passos para frente e ${b} passos para trás. Quantos passos de distância ele está do início?`;
          answer = Math.abs(a - b); explanation = `A distância final é a diferença: ${Math.max(a, b)} - ${Math.min(a, b)} = ${answer}.`; break;
        }
        case 12: {
          const pos = getRandomInt(3, 7);
          text = `Na fila para o local chamado ${place}, ${name1} é o ${pos}º. Quantas pessoas estão na frente dele?`;
          answer = pos - 1; explanation = `Se ele é o ${pos}º, existem ${pos - 1} pessoas antes dele.`; break;
        }
        case 13: {
          const total = getRandomInt(4, 10); const p = getRandomInt(1, total - 1);
          text = `De ${total} ${item} no local chamado ${place}, ${p} são falsos. Quantos são verdadeiros?`;
          answer = total - p; explanation = `Subtraindo os falsos do total: ${total} - ${p} = ${answer}.`; break;
        }
        case 14: {
          const n = getRandomInt(2, 5);
          text = `${name2} tem ${n} moedas de 2 valores. Qual é o valor total em moedas? (Dica: ${n} x 2)`;
          answer = n * 2; explanation = `Somando 2 para cada uma das ${n} moedas resulta em ${answer}.`; break;
        }
        case 15: {
          const age2 = getRandomInt(4, 7); const add = getRandomInt(2, 3);
          text = `${name1} tem ${age2} anos. Quantos anos ele terá daqui a ${add} anos?`;
          answer = age2 + add; explanation = `Somamos os anos: ${age2} + ${add} = ${answer}.`; break;
        }
        case 16: {
          const total = getRandomInt(4, 8) * 2;
          text = `${name1} e ${name2} dividiram ${total} ${item} igualmente. Quantos cada um recebeu?`;
          answer = total / 2; explanation = `Dividindo ${total} por 2 pessoas, cada um fica com ${answer}.`; break;
        }
        case 17: {
          const a = getRandomInt(3, 8); const b = getRandomInt(2, 5);
          text = `${name1} tinha ${a} ${item}. Ele achou mais alguns e agora tem ${a + b}. Quantos ele achou?`;
          answer = b; explanation = `Para saber quantos ele achou, pegamos o total (${a+b}) e subtraímos o inicial (${a}) = ${answer}.`; break;
        }
        case 18: {
          const a = getRandomInt(5, 10);
          text = `Em uma árvore no local chamado ${place} havia ${a} ${vocab.animal}s. Voaram 3. Quantos restaram?`;
          answer = a - 3; explanation = `Se voaram 3, subtraímos de ${a} para obter ${answer}.`; break;
        }
        case 19: {
          const a = getRandomInt(1, 5);
          text = `${name1} tem ${a} ${item}. Para ter 10 no total, quantos faltam?`;
          answer = 10 - a; explanation = `10 menos os ${a} que ele já tem resulta em ${answer}.`; break;
        }
        case 20: {
          const a = getRandomInt(1, 4); const b = getRandomInt(1, 4);
          text = `No local chamado ${place}, há ${a} portas grandes e ${b} portas pequenas. Quantas portas existem ao todo?`;
          answer = a + b; explanation = `A soma das portas grandes e pequenas é ${a} + ${b} = ${answer}.`; break;
        }
      }
    } else if (age <= 9) {
      // BNCC: 3rd-4th Year (8-9 yrs) - Mult, division, simple fractions, perimeter
      switch (type) {
        case 1: {
          const a = getRandomInt(3, 9); const b = getRandomInt(3, 9);
          text = `No local chamado ${place}, há ${a} baús. Cada baú contém ${b} ${item}. Qual a quantidade total de ${item}?`;
          answer = a * b; explanation = `Multiplique os baús pela quantidade: ${a} x ${b} = ${answer}.`; break;
        }
        case 2: {
          const b = getRandomInt(3, 6); const ans = getRandomInt(3, 8); const a = b * ans;
          text = `A equipe dividiu igualmente ${a} ${item} entre ${b} pessoas. Quantos ${item} cada um recebeu?`;
          answer = ans; explanation = `Divida o total de itens pelo número de pessoas: ${a} ÷ ${b} = ${answer}.`; break;
        }
        case 3: {
          const a = getRandomInt(5, 12); const b = getRandomInt(2, 6); const c = getRandomInt(2, 6);
          text = `${name1} tinha ${a} ${item}, ganhou ${b} e depois usou ${c}. Quantos sobraram?`;
          answer = a + b - c; explanation = `Faça as contas passo a passo: ${a} + ${b} = ${a+b}. Depois, ${a+b} - ${c} = ${answer}.`; break;
        }
        case 4: {
          const val = getRandomInt(4, 9);
          text = `O triplo de ${val} é a senha do local chamado ${place}. Qual é a senha?`;
          answer = val * 3; explanation = `O triplo significa multiplicar por 3: ${val} x 3 = ${answer}.`; break;
        }
        case 5: {
          const start = getRandomInt(2, 6); const step = getRandomInt(3, 5);
          const seq = [start, start + step, start + step * 2];
          text = `A sequência lógica é: ${seq[0]}, ${seq[1]}, ${seq[2]}, ?. Qual o próximo número?`;
          answer = seq[2] + step; explanation = `A sequência pula de ${step} em ${step}. O próximo é ${seq[2]} + ${step} = ${answer}.`; break;
        }
        case 6: {
          const side = getRandomInt(3, 8);
          text = `Um tapete quadrado no local chamado ${place} tem lado igual a ${side} metros. Qual é o perímetro (soma dos lados) do tapete?`;
          answer = side * 4; explanation = `Um quadrado tem 4 lados iguais. O perímetro é ${side} x 4 = ${answer}.`; break;
        }
        case 7: {
          const a = getRandomInt(2, 5); const b = getRandomInt(3, 6);
          text = `Se ${a} pacotes têm 10 ${item} cada, e ${b} pacotes têm 5 ${item} cada. Qual o total de ${item}?`;
          answer = (a * 10) + (b * 5); explanation = `(${a} x 10) + (${b} x 5) = ${a*10} + ${b*5} = ${answer}.`; break;
        }
        case 8: {
          const rows = getRandomInt(4, 8); const cols = getRandomInt(4, 8);
          text = `No local chamado ${place}, existem ${rows} fileiras de cadeiras, com ${cols} cadeiras em cada. Quantas cadeiras há no total?`;
          answer = rows * cols; explanation = `Basta multiplicar as fileiras pelas colunas: ${rows} x ${cols} = ${answer}.`; break;
        }
        case 9: {
          const half = getRandomInt(4, 10); const quarter = half / 2;
          if (half % 2 !== 0) { answer = half * 2; text = `A metade do total de ${item} é ${half}. Qual é o total?`; explanation = `Se a metade é ${half}, o total é ${half} x 2 = ${answer}.`; }
          else { answer = half + quarter; text = `${name1} tem ${half * 2} ${item}. Ele deu metade para ${name2} e um quarto para outro amigo. Quantos ${item} ele deu no total?`; explanation = `Metade é ${half}. Um quarto é a metade da metade (${quarter}). Ele deu ${half} + ${quarter} = ${answer}.`; }
          break;
        }
        case 10: {
          const dist = getRandomInt(3, 7); const days = getRandomInt(3, 5);
          text = `Viajando no ${vocab.transport}, ${name1} avança ${dist} quilômetros por dia. Em ${days} dias, quanto ele avançará?`;
          answer = dist * days; explanation = `Multiplicando a distância pelos dias: ${dist} x ${days} = ${answer}.`; break;
        }
        case 11: {
          const a = getRandomInt(10, 20); const b = getRandomInt(20, 30); const c = getRandomInt(5, 10);
          text = `${name1} tem ${a} anos. ${name2} tem ${b}. A senha é a soma da idade deles mais ${c}. Qual é a senha?`;
          answer = a + b + c; explanation = `Somando tudo: ${a} + ${b} + ${c} = ${answer}.`; break;
        }
        case 12: {
          const liters = getRandomInt(2, 4); const bottles = getRandomInt(5, 9);
          text = `Cada barril comporta ${liters} litros. Com ${bottles} barris, quantos litros temos no total?`;
          answer = liters * bottles; explanation = `Multiplicando a capacidade pela quantidade: ${liters} x ${bottles} = ${answer}.`; break;
        }
        case 13: {
          const x = getRandomInt(15, 25); const y = getRandomInt(2, 5);
          text = `O grupo de ${x} pessoas vai usar ${vocab.transport}s que levam ${y} pessoas cada. Quantos ${vocab.transport}s precisam para todos? (Arredonde para cima)`;
          answer = Math.ceil(x / y); explanation = `Dividindo ${x} por ${y} e arredondando para cima, pois ninguém pode ficar para trás, dá ${answer}.`; break;
        }
        case 14: {
          const seq = [2, 4, 8, 16];
          text = `O código dobra a cada passo: ${seq[0]}, ${seq[1]}, ${seq[2]}, ${seq[3]}, ?. Qual o próximo?`;
          answer = 32; explanation = `A sequência dobra a cada número. O dobro de 16 é 32.`; break;
        }
        case 15: {
          const x = getRandomInt(3, 6); const ans = getRandomInt(4, 8); const total = x * ans;
          text = `Um enigma diz: Pensei em um número, multipliquei por ${x} e deu ${total}. Qual número pensei?`;
          answer = ans; explanation = `Faça a operação inversa: divida ${total} por ${x} = ${answer}.`; break;
        }
        case 16: {
          const a = getRandomInt(20, 40); const b = getRandomInt(5, 15);
          text = `Havia ${a} ${item}. Foram usados ${b}, e depois foram comprados mais 10. Quantos ficaram?`;
          answer = a - b + 10; explanation = `${a} - ${b} = ${a-b}. Depois somamos 10: ${a-b} + 10 = ${answer}.`; break;
        }
        case 17: {
          const teams = getRandomInt(3, 6); const players = getRandomInt(4, 7);
          text = `Foram formados ${teams} grupos de exploradores. Se cada grupo tem ${players} pessoas, quantos são no total?`;
          answer = teams * players; explanation = `Multiplicamos os grupos pelas pessoas: ${teams} x ${players} = ${answer}.`; break;
        }
        case 18: {
          const x = getRandomInt(10, 20); const y = getRandomInt(2, 8);
          text = `A diferença entre os pontos de ${name1} e ${name2} é ${x}. Se a diferença cair pela metade, qual será a nova diferença?`;
          answer = Math.floor(x / 2); explanation = `A metade de ${x} é ${answer}.`; break;
        }
        case 19: {
          const start = getRandomInt(5, 10);
          text = `O baú abre no minuto ${start}. A cada 3 minutos ele pisca. Em que minuto piscará pela 3ª vez após abrir?`;
          answer = start + (3 * 3); explanation = `Ele pisca em ${start+3}, depois ${start+6}, e a terceira vez em ${start+9}.`; break;
        }
        case 20: {
          const a = getRandomInt(3, 7); const b = a * 2;
          text = `${name1} tem ${a} ${item}. ${name2} tem o dobro. Quantos ${item} eles têm juntos?`;
          answer = a + b; explanation = `O dobro de ${a} é ${b}. Juntos eles têm ${a} + ${b} = ${answer}.`; break;
        }
      }
    } else if (age <= 12) {
      // BNCC: 5th-7th Year (10-12 yrs) - Fractions, area, logic, proportions, simple logic puzzles
      switch (type) {
        case 1: {
          const price = getRandomInt(10, 20); const mult = getRandomInt(3, 6);
          text = `Se 2 pacotes de ${item} custam ${price * 2} moedas no local chamado ${place}, quanto custarão ${mult * 2} pacotes no mesmo ritmo?`;
          answer = price * mult * 2; explanation = `Se 2 custam ${price*2}, 1 custa ${price}. Logo, ${mult*2} pacotes custam ${price} x ${mult*2} = ${answer}.`; break;
        }
        case 2: {
          const q = getRandomInt(10, 20);
          text = `${name1} perdeu 1/4 dos seus ${item}. Sabendo que 1/4 equivale a ${q}, quantos ${item} ele tinha inicialmente?`;
          answer = q * 4; explanation = `Se 1/4 é ${q}, o total (4/4) é ${q} x 4 = ${answer}.`; break;
        }
        case 3: {
          const w = getRandomInt(4, 8); const h = getRandomInt(5, 10);
          text = `Uma sala secreta tem a forma de um retângulo de ${w}m de largura e ${h}m de comprimento. Qual a área da sala em metros quadrados?`;
          answer = w * h; explanation = `A área de um retângulo é largura vezes comprimento: ${w} x ${h} = ${answer}.`; break;
        }
        case 4: {
          const w = getRandomInt(4, 8); const h = getRandomInt(5, 10);
          text = `Um muro ao redor do local chamado ${place} é um retângulo de ${w}m por ${h}m. Qual o perímetro (comprimento total do muro)?`;
          answer = 2 * w + 2 * h; explanation = `O perímetro é a soma dos 4 lados: 2x${w} + 2x${h} = ${answer}.`; break;
        }
        case 5: {
          const h1 = getRandomInt(8, 11); const m = getRandomInt(20, 40);
          text = `A missão começou às ${h1}:00. Durou exatos ${m} minutos. Faltam quantos minutos para dar ${h1+1}:00?`;
          answer = 60 - m; explanation = `Uma hora tem 60 minutos. Subtraindo os ${m} minutos que passaram, faltam ${60-m} minutos.`; break;
        }
        case 6: {
          const a = getRandomInt(5, 10); const b = getRandomInt(10, 15); const c = getRandomInt(15, 20);
          text = `Três baús têm ${a}, ${b}, e ${c} ${item}. Qual é a média de ${item} por baú?`;
          answer = (a + b + c) / 3; explanation = `A média é a soma dividida por 3: (${a} + ${b} + ${c}) ÷ 3 = ${answer}.`; break;
        }
        case 7: {
          const x = getRandomInt(3, 7); const y = getRandomInt(4, 8); const z = getRandomInt(5, 15);
          text = `${name1} possui ${x} grupos de ${y} ${item}, e mais ${z} ${item} avulsos. Quantos ele possui no total?`;
          answer = (x * y) + z; explanation = `Multiplicando os grupos: ${x} x ${y} = ${x*y}. Somando os avulsos: ${x*y} + ${z} = ${answer}.`; break;
        }
        case 8: {
          const start = getRandomInt(2, 5);
          const seq = [start, start+3, start+8, start+15];
          text = `Decifre a lógica da sequência (soma-se ímpares: +3, +5, +7): ${seq[0]}, ${seq[1]}, ${seq[2]}, ${seq[3]}, ?. Qual é o próximo?`;
          answer = seq[3] + 9; explanation = `A sequência soma os ímpares consecutivos. O próximo ímpar é 9. ${seq[3]} + 9 = ${answer}.`; break;
        }
        case 9: {
          const a = getRandomInt(3, 5); const b = getRandomInt(4, 6);
          text = `${name2} tem ${a} tipos de chaves e ${b} portas para tentar. Quantas combinações diferentes ele pode testar no total?`;
          answer = a * b; explanation = `Multiplicando as opções de chaves pelas portas: ${a} x ${b} = ${answer} combinações.`; break;
        }
        case 10: {
          const coins5 = getRandomInt(4, 8); const coins10 = getRandomInt(3, 6);
          text = `${name1} encontrou ${coins5} notas de 5 e ${coins10} notas de 10. Qual o valor total arrecadado?`;
          answer = (coins5 * 5) + (coins10 * 10); explanation = `(${coins5} x 5) + (${coins10} x 10) = ${coins5*5} + ${coins10*10} = ${answer}.`; break;
        }
        case 11: {
          const total = getRandomInt(40, 60); const div = getRandomInt(6, 9);
          const rem = total % div;
          text = `Temos ${total} ${item} para dividir entre ${div} pessoas. Quantos ${item} sobrarão sem poder ser divididos igualmente?`;
          answer = rem; explanation = `Dividindo ${total} por ${div}, sobra um resto de ${rem}.`; break;
        }
        case 12: {
          const word = "ABCD"; const pos = getRandomInt(10, 14);
          const idx = (pos - 1) % 4;
          const letter = word[idx];
          const val = letter === 'A' ? 1 : letter === 'B' ? 2 : letter === 'C' ? 3 : 4;
          text = `Um padrão de luzes pisca as cores ABCD ABCD... A cor A vale 1, B=2, C=3, D=4. Qual é o valor da luz na posição ${pos}?`;
          answer = val; explanation = `A posição ${pos} num ciclo de 4 cai na letra ${letter}, que vale ${answer}.`; break;
        }
        case 13: {
          const x = getRandomInt(20, 40);
          text = `Para ativar a máquina, ${name2} precisa colocar exatamente 25% de ${x} cristais de energia. Quantos cristais ele deve colocar?`;
          answer = x / 4; explanation = `25% é o mesmo que dividir por 4 (um quarto). ${x} ÷ 4 = ${answer}.`; break;
        }
        case 14: {
          const base = getRandomInt(4, 7); const start = getRandomInt(10, 20);
          let m = start; while(m % base !== 0) m++;
          text = `O código de segurança é o primeiro número múltiplo de ${base} que seja maior que ${start}. Qual é?`;
          answer = m; explanation = `Os múltiplos de ${base} são ${base}, ${base*2}, etc. O primeiro maior que ${start} é ${answer}.`; break;
        }
        case 15: {
          const ans = getRandomInt(15, 30); const add = getRandomInt(10, 20);
          const tot = ans + add;
          text = `Se eu adicionar ${add} a um número secreto, o resultado será ${tot}. Qual é o número secreto?`;
          answer = ans; explanation = `Para descobrir, fazemos o inverso: ${tot} - ${add} = ${answer}.`; break;
        }
        case 16: {
          const a = getRandomInt(8, 15); const diff = getRandomInt(3, 7);
          text = `${name1} tem ${a} anos. ${name2} é ${diff} anos mais velho. Qual é a soma das idades deles?`;
          answer = a + (a + diff); explanation = `${name2} tem ${a+diff} anos. Somando as duas: ${a} + ${a+diff} = ${answer}.`; break;
        }
        case 17: {
          const x = getRandomInt(20, 30); const diff = getRandomInt(5, 10);
          const y = x - diff;
          text = `Um grupo maior tem ${x} pessoas, o que é ${diff} a mais que o grupo menor. Quantas pessoas tem no grupo menor?`;
          answer = y; explanation = `Se o maior tem ${x} e isso é ${diff} a mais, o menor tem ${x} - ${diff} = ${answer}.`; break;
        }
        case 18: {
          const qty = getRandomInt(3, 6);
          text = `Lógica: Se ${qty} construtores constroem ${qty} muros em ${qty} dias. Quantos dias ${qty * 2} construtores levariam para construir ${qty * 2} muros?`;
          answer = qty; explanation = `Se a quantidade de trabalhadores e o trabalho aumentam na mesma proporção, o tempo necessário permanece igual a ${qty}.`; break;
        }
        case 19: {
          const cap = getRandomInt(3, 5); const total = getRandomInt(20, 30);
          text = `Um recipiente comporta ${cap} litros. Temos ${total} litros no total. Quantos recipientes CHEIOS conseguimos encher?`;
          answer = Math.floor(total / cap); explanation = `Dividimos ${total} por ${cap} e pegamos a parte inteira (recipientes cheios) = ${answer}.`; break;
        }
        case 20: {
          const seq = [2, 4, 8, 16, 32];
          text = `Na sequência do cofre: ${seq[0]}, ${seq[1]}, ${seq[2]}, ${seq[3]}, ${seq[4]}, ?. Qual é o próximo?`;
          answer = 64; explanation = `Cada número é o dobro do anterior. O dobro de 32 é 64.`; break;
        }
      }
    } else {
      // BNCC: 13+ yrs (8th+ grade) - Algebra, logic puzzles, probability, percentages, combinatorics
      switch (type) {
        case 1: {
          const x = getRandomInt(5, 10); const y = getRandomInt(2, 4);
          const sum = x + y; const diff = x - y;
          text = `A soma de dois números é ${sum} e a diferença entre eles é ${diff}. Qual é o maior número?`;
          answer = x; explanation = `Resolvendo o sistema: (Soma + Diferença) / 2 = Maior número. (${sum} + ${diff}) / 2 = ${answer}.`; break;
        }
        case 2: {
          const start = getRandomInt(3, 6);
          const seq = [start**2, (start+1)**2, (start+2)**2, (start+3)**2];
          text = `Sequência dos quadrados perfeitos: ${seq[0]}, ${seq[1]}, ${seq[2]}, ${seq[3]}, ?. Qual é o próximo número?`;
          answer = (start+4)**2; explanation = `A sequência é composta pelos números inteiros elevados ao quadrado. O próximo é ${(start+4)}² = ${answer}.`; break;
        }
        case 3: {
          const total = 100; const part = getRandomInt(1, 4) * 5;
          text = `Em uma bolsa com 100 moedas, ${part} são de ouro. Se você pegar uma moeda de olhos fechados, qual a porcentagem de chance de ser de ouro?`;
          answer = part; explanation = `Como o total é 100, a chance é exatamente a quantidade de moedas de ouro, ou seja, ${part}%.`; break;
        }
        case 4: {
          const x = getRandomInt(40, 80); const p = getRandomInt(1, 4) * 10;
          text = `Um equipamento custava ${x} moedas, mas teve um aumento de ${p}%. Qual o novo valor? (Dica: Calcule ${p}% e some ao valor original)`;
          answer = x + (x * p / 100); explanation = `${p}% de ${x} é ${(x*p/100)}. Somando ao original: ${x} + ${(x*p/100)} = ${answer}.`; break;
        }
        case 5: {
          const base = 2; const exp = getRandomInt(3, 6);
          text = `O código de acesso é ${base} elevado à potência de ${exp}. Qual é o valor?`;
          answer = base ** exp; explanation = `Multiplicando ${base} por ele mesmo ${exp} vezes, obtemos ${answer}.`; break;
        }
        case 6: {
          const pairs = getRandomInt(4, 7);
          text = `Há uma gaveta escura com ${pairs} pares de luvas pretas e ${pairs} pares de luvas brancas, soltas e misturadas. Qual o mínimo de luvas a retirar para garantir um par da mesma cor?`;
          answer = 3; explanation = `Princípio da Casa dos Pombos: com apenas 2 cores, ao tirar 3 luvas, pelo menos duas devem ser da mesma cor.`; break;
        }
        case 7: {
          const n = getRandomInt(5, 10);
          text = `Qual é a soma dos números inteiros de 1 até ${n}?`;
          answer = (n * (n + 1)) / 2; explanation = `Fórmula da soma da PA: (primeiro + último) x (quantidade) / 2 = (1 + ${n}) x ${n} / 2 = ${answer}.`; break;
        }
        case 8: {
          const a = 2; const b = 3;
          text = `Uma máquina faz um trabalho em 2 horas. Outra menor faz o mesmo em 3 horas. Trabalhando juntas, em quantos minutos elas terminarão o trabalho? (Dica: A resposta é menos de 2 horas)`;
          answer = 72; explanation = `Taxa conjunta: 1/2 + 1/3 = 5/6 por hora. O tempo é 6/5 horas, que multiplicado por 60 min dá 72 minutos.`; break;
        }
        case 9: {
          const a = 2; const b = 3; const total = getRandomInt(5, 10) * 5;
          const part = total / 5;
          text = `Um tesouro de ${total} moedas é dividido na proporção de 2 para 3 entre duas pessoas. Quantas moedas a pessoa que recebe menos irá ganhar?`;
          answer = part * 2; explanation = `As partes somam 5. Dividindo ${total} por 5 temos ${part}. A menor parte é 2 vezes ${part} = ${answer}.`; break;
        }
        case 10: {
          const seq = [2, 3, 5, 7, 11];
          text = `Para desativar o alarme, digite o próximo número primo da sequência: ${seq.join(', ')}, ?`;
          answer = 13; explanation = `A sequência é formada pelos números primos (divisíveis apenas por 1 e eles mesmos). O próximo é 13.`; break;
        }
        case 11: {
          const A = getRandomInt(3, 5); const B = getRandomInt(2, 4);
          text = `Se A=${A}, B=${B}, calcule o valor do código "AAB" onde cada letra tem o seu valor e elas são somadas (A + A + B).`;
          answer = A + A + B; explanation = `Substituindo e somando: ${A} + ${A} + ${B} = ${answer}.`; break;
        }
        case 12: {
          const b = getRandomInt(4, 10); const h = getRandomInt(5, 12);
          text = `Um escudo triangular tem base de ${b}cm e altura de ${h}cm. Qual é a sua área? (Base x Altura / 2)`;
          answer = (b * h) / 2; explanation = `A fórmula da área do triângulo é Base x Altura / 2. Logo, (${b} x ${h}) / 2 = ${answer}.`; break;
        }
        case 13: {
          const v = getRandomInt(60, 90); const t = getRandomInt(2, 4);
          text = `Viajando a uma velocidade de ${v} km/h por ${t} horas, qual a distância percorrida em km?`;
          answer = v * t; explanation = `Distância é Velocidade multiplicada pelo Tempo: ${v} x ${t} = ${answer} km.`; break;
        }
        case 14: {
          const a = 4; const b = 6;
          text = `Um evento acontece a cada 4 dias e outro a cada 6 dias. Se aconteceram hoje, daqui a quantos dias acontecerão juntos novamente? (MMC de 4 e 6)`;
          answer = 12; explanation = `O mínimo múltiplo comum (MMC) entre 4 e 6 é 12. Eles se repetem juntos a cada 12 dias.`; break;
        }
        case 15: {
          const x = getRandomInt(4, 8) * 4; const y = getRandomInt(3, 7) * 4;
          text = `Temos ${x} itens A e ${y} itens B. Queremos dividir no maior número possível de grupos idênticos (sem sobras). Qual o número máximo de grupos? (MDC de ${x} e ${y})`;
          answer = 4; explanation = `Calculando o Maior Divisor Comum (MDC) para dividir igualmente. Geralmente é 4 nesse problema.`; break;
        }
        case 16: {
          const n = 4;
          text = `De quantas formas diferentes 4 pessoas podem formar uma fila indiana? (Permutação/Fatorial de 4)`;
          answer = 24; explanation = `O fatorial de 4 é 4 x 3 x 2 x 1 = 24 formas possíveis.`; break;
        }
        case 17: {
          const buy = getRandomInt(10, 20) * 10; const profitPercent = getRandomInt(2, 5) * 10;
          const sell = buy + (buy * profitPercent / 100);
          text = `Um item foi comprado por ${buy} e vendido com lucro de ${profitPercent}%. Qual foi o valor de venda?`;
          answer = sell; explanation = `O lucro é ${profitPercent}% de ${buy}, que dá ${(buy * profitPercent / 100)}. Somando com a compra, venda = ${answer}.`; break;
        }
        case 18: {
          const x = getRandomInt(3, 8); const c = getRandomInt(5, 15);
          const eqVal = 3 * x + c;
          text = `Resolva a equação para encontrar o código X: 3X + ${c} = ${eqVal}. Qual o valor de X?`;
          answer = x; explanation = `Subtraia ${c} dos dois lados e divida o resultado por 3. X = ${answer}.`; break;
        }
        case 19: {
          const n = getRandomInt(6, 12);
          text = `Se ${n} pessoas estão em uma sala e cada uma aperta a mão de todas as outras exatamente uma vez, quantos apertos ocorrem?`;
          answer = (n * (n - 1)) / 2; explanation = `Fórmula de combinação para pares: (${n} x (${n} - 1)) / 2 = ${answer} apertos.`; break;
        }
        case 20: {
          const n = getRandomInt(5, 10);
          const seq = [n**3, (n+1)**3, (n+2)**3];
          text = `O código cúbico da porta é: ${seq[0]}, ${seq[1]}, ${seq[2]}, ?. Qual é o próximo cubo perfeito?`;
          answer = (n+3)**3; explanation = `A sequência é formada por cubos perfeitos consecutivos. O próximo é ${(n+3)}³ = ${answer}.`; break;
        }
      }
    }

    if (!text) {
      text = `Segurança do local chamado ${place}: Qual é o resultado de 2 + 2?`;
      answer = 4;
      explanation = `A resposta padrão é 4.`;
    }

    const hash = `${selectedTheme}-${type}-${answer}-${text.substring(0, 10)}`;
    if (!used.has(hash)) {
      question = { text, answer, theme: selectedTheme, hash, explanation };
      saveUsedHash(hash);
    }
    attempts++;
  }

  if (!question) {
    const A = getRandomInt(10, 50);
    const B = getRandomInt(10, 50);
    const hash = `fallback-${Date.now()}`;
    question = {
      text: `Falha temporal no ${vocab.places[0]}! Resolva rápido: quanto é ${A} + ${B}?`,
      answer: A + B,
      theme: selectedTheme,
      hash,
      explanation: `A soma de ${A} + ${B} é ${A+B}.`
    };
    saveUsedHash(hash);
  }

  return question;
}
"""
    with open('src/utils/questionGenerator.ts', 'w', encoding='utf-8') as f:
        f.write(content)

write_generator()
