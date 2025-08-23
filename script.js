// Elementos do DOM
const calculateBtn = document.getElementById('calculateBtn');
const returnBtn = document.getElementById('returnBtn');
const alienMessageInput = document.getElementById('alienMessage');
const resultSection = document.getElementById('resultSection');
const calculationSteps = document.getElementById('calculationSteps');
const decodedMessage = document.getElementById('decodedMessage');

// Event listeners
calculateBtn.addEventListener('click', handleCalculate);
returnBtn.addEventListener('click', handleReturn);

// Função principal para calcular/decodificar a mensagem
function handleCalculate(e) {
  e.preventDefault();
  const input = alienMessageInput.value.trim();
  if (!input) {
    alert('Por favor, insira uma mensagem codificada!');
    return;
  }
  try {
    const result = decodeAlienMessage(input);
    displayResult(result);
  } catch (error) {
    alert('Erro ao decodificar a mensagem. Verifique o formato de entrada.');
    console.error('Decoding error:', error);
  }
}

// Função para retornar ao estado inicial
function handleReturn(e) {
  e.preventDefault();
  alienMessageInput.value = '';
  resultSection.classList.remove('show');
  calculationSteps.innerHTML = '';
  decodedMessage.textContent = '';
}

// Função para dividir um número concatenado em dois códigos ASCII
function splitConcatenatedNumber(numStr) {
  // Tenta diferentes pontos de divisão para encontrar códigos ASCII válidos
  for (let i = 2; i <= 3; i++) {
    if (i < numStr.length) {
      const firstCode = parseInt(numStr.substring(0, i));
      const secondCode = parseInt(numStr.substring(i));

      // Verifica se ambos são códigos ASCII válidos (32-126)
      if (firstCode >= 32 && firstCode <= 126 && secondCode >= 32 && secondCode <= 126) {
        return [firstCode, secondCode];
      }
    }
  }

  // Se não encontrar códigos válidos, tenta divisão no meio
  const midPoint = Math.floor(numStr.length / 2);
  const firstCode = parseInt(numStr.substring(0, midPoint));
  const secondCode = parseInt(numStr.substring(midPoint));

  return [firstCode, secondCode];
}

// Função principal para decodificar a mensagem alienígena
function decodeAlienMessage(input) {
  // Parse dos números de entrada
  const numbers = parseInputNumbers(input);

  // PASSO 1: Inverte a ordem dos conjuntos numéricos (conforme regra 2)
  const reversedNumbers = numbers.slice().reverse();

  // PASSO 2: Decodifica cada conjunto (conforme regra 3)
  const decodingSteps = [];
  let decodedPairs = [];

  reversedNumbers.forEach((num, index) => {
    const numStr = num.toString();

    // Verifica se o número tem pelo menos 4 dígitos (2 códigos ASCII mínimos)
    if (numStr.length < 4) {
      throw new Error(`Número ${num} deve ter pelo menos 4 dígitos para representar 2 caracteres ASCII`);
    }

    // Divide o número concatenado em dois códigos ASCII
    const [firstCode, secondCode] = splitConcatenatedNumber(numStr);

    // Converte códigos para caracteres
    const firstChar = String.fromCharCode(firstCode);
    const secondChar = String.fromCharCode(secondCode);
    const pairResult = firstChar + secondChar;

    decodingSteps.push({
      originalNumber: num,
      firstCode: firstCode,
      secondCode: secondCode,
      firstChar: firstChar,
      secondChar: secondChar,
      result: pairResult
    });

    decodedPairs.push(pairResult);
  });

  // Junta todos os pares para formar a mensagem final
  const finalMessage = decodedPairs.join('');

  return {
    originalInput: input,
    parsedNumbers: numbers,
    reversedNumbers: reversedNumbers,
    decodingSteps: decodingSteps,
    decodedPairs: decodedPairs,
    finalMessage: finalMessage
  };
}

// Função para fazer parse dos números de entrada
function parseInputNumbers(input) {
  const cleanInput = input.replace(/[\[\]]/g, '').trim();
  const numberStrings = cleanInput.split(',').map(s => s.trim());

  const numbers = numberStrings.map(str => {
    const num = parseInt(str);
    if (isNaN(num)) {
      throw new Error(`"${str}" não é um número válido`);
    }
    return num;
  });

  return numbers;
}

// Função para exibir o resultado na interface
function displayResult(result) {
  let stepsHTML = `
    <div style="margin-bottom: 15px;">
        <strong>📝 Entrada Original:</strong> [${result.originalInput}]<br>
        <strong>🔢 Números Parseados:</strong> [${result.parsedNumbers.join(', ')}]<br>
        <strong>🔄 Ordem Invertida:</strong> [${result.reversedNumbers.join(', ')}]
    </div>
    <div style="margin-bottom: 15px;">
        <strong>🔧 Processo de Decodificação:</strong>
    </div>
  `;

  result.decodingSteps.forEach((step, index) => {
    stepsHTML += `
      <div style="margin-bottom: 10px; padding-left: 10px; border-left: 2px solid #8a2be2;">
          ${index + 1}. ${step.originalNumber} → ${step.firstCode} + ${step.secondCode} →
          "${step.firstChar}" + "${step.secondChar}" = "${step.result}"
      </div>
    `;
  });

  stepsHTML += `
    <div style="margin-top: 15px; padding: 10px; background: rgba(138, 43, 226, 0.1); border-radius: 5px;">
        <strong>🎯 Resultado Final:</strong> [${result.decodedPairs.join(', ')}] = "${result.finalMessage}"
    </div>
  `;

  calculationSteps.innerHTML = stepsHTML;
  decodedMessage.textContent = `"${result.finalMessage}"`;

  resultSection.classList.add('show');

  setTimeout(() => {
    resultSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, 100);
}

// Função de inicialização
document.addEventListener('DOMContentLoaded', function () {
  console.log('🚀 Decodificador de Mensagem Alienígena inicializado!');
});
