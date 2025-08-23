README — Decodificador de Mensagem Alienígena 👽🚀
Descrição rápida
Este projeto decodifica mensagens numéricas enviadas por alienígenas onde cada número é a concatenação de dois códigos ASCII (cada par → 2 caracteres). A entrada chega com os pares na ordem invertida; o decodificador reverte a ordem, separa cada número em dois códigos ASCII válidos e reconstrói a mensagem legível. Este README explica a lógica, o comportamento esperado, exemplos, recomendações de fonte/estética (com emojis) e instruções de uso/validação.

Índice

Visão geral e objetivos 🎯
Regras do desafio e lógica principal 🧠
Heurística de separação (por que e como) 🔍
Exemplos passo a passo (confirmados) ✅
Entradas corretas recomendadas para teste 🧪
Boas práticas para gerar novas mensagens ✍️
UI / Estética: fonte e emojis (como melhorar a apresentação) 🎨
Limitações, avisos e próximos passos ⚠️
Visão geral e objetivos 🎯
O objetivo é receber uma sequência de números (separados por vírgula), onde cada número representa dois códigos ASCII concatenados e a sequência já está invertida. O fluxo é simples: inverter a lista → dividir cada número em dois códigos ASCII → converter para caracteres → concatenar em ordem correta e exibir passos detalhados.

Regras do desafio e lógica principal 🧭

A entrada é uma sequência de números (ex.: 10897, 72111) onde cada número = concatenação(decimal) de dois códigos ASCII.
A sequência recebida vem invertida; a primeira ação é reverter a ordem (reverse).
Para cada número (após reverter), separar em dois códigos ASCII válidos (imprimíveis) e converter ambos para caracteres.
Juntar os pares decodificados, nessa ordem, para formar a mensagem final.
Por que validar códigos ASCII?

ASCII imprimível está no intervalo decimal 32 a 126.
Cada caractere ASCII pode ter 2 ou 3 dígitos (ex.: 72 → 'H'; 111 → 'o').
A concatenação de dois códigos gera números com 4, 5 ou 6 dígitos. Determinar o ponto correto de divisão é crucial para evitar caracteres de controle ou valores inválidos.
Heurística de separação (detalhada) 🔍

Converta o número em string (ex.: 72111 → "72111").
Teste divisões que façam sentido para ASCII imprimível: priorizar 2+3 quando o resultado for (2 dígitos entre 32–99) + (3 dígitos entre 100–126); caso contrário testar 3+2; para 4 dígitos usar 2+2; para 6 dígitos normalmente 3+3.
Sempre verificar se ambos os códigos resultantes estão no intervalo imprimível (32–126).
Se houver ambiguidade (duas divisões válidas), escolher a que resulta em caracteres mais plausíveis (por ex., letras minúsculas quando o contexto indicar uma palavra comum).
Se nenhuma divisão produzir códigos válidos, usar divisão pela metade como fallback e sinalizar aviso (console/warn) para inspeção manual.
Exemplos passo a passo (com explicação) ✅

"Hola"

ASCII: H=72, o=111, l=108, a=97

Pares originais (antes de inverter): [72,111] → "72111"; [108,97] → "10897"

Entrada (invertida): [10897, 72111]

Processo: inverter → [72111, 10897]; 72111 → 72 + 111 → "Ho"; 10897 → 108 + 97 → "la" → Resultado: "Hola"

"Vida"

ASCII: V=86, i=105, d=100, a=97

Pares originais: "86105", "10097"

Entrada (invertida): 10097, 86105 → inverter → 86105, 10097 → "Vi" + "da" → "Vida"

"Casa"

ASCII: C=67, a=97, s=115, a=97

Pares originais: "6797", "11597"

Entrada (invertida): 11597, 6797 → inverter → 6797, 11597 → "Ca" + "sa" → "Casa"

Entradas corretas recomendadas para teste 🧪

Hola: 10897, 72111
Vida: 10097, 86105
Casa: 11597, 6797
Amor: 111114, 65109
Sol (com padding espaço): 10832, 83111
Boas práticas para criar novas entradas ✍️

Sempre agrupe a mensagem original em pares de 2 caracteres. Converter cada caractere para seu código ASCII decimal e concatenar os dois códigos.
Faça isso para cada par e mantenha a ordem natural. Antes de fornecer a entrada ao decodificador, inverta a lista (porque o protocolo define que a transmissão veio invertida).
Para palavras com número ímpar de caracteres, use padding (por exemplo, um espaço ASCII 32) para formar o último par.
Verifique manualmente que todas as divisões resultantes produzirão códigos entre 32 e 126.
UI / Estética: fonte e emojis (como melhorar a apresentação) 🎨✨

Fonte recomendada: use uma fonte sans moderna e legível para a interface, como "Raleway", "Poppins" ou "Inter" — elas funcionam bem com o estilo sci-fi/neon.
Como aplicar a fonte (orientação, sem trechos de código): inclua o link da fonte do Google Fonts no head do HTML e defina a regra CSS do body para usar essa família (ex.: body { font-family: 'Raleway', sans-serif; }).
Emojis: adicionar emojis nos rótulos e títulos melhora a leitura e destaca seções (ex.: 🚀 para o título, 📡 para resultados, 🔧 para o processo de decodificação, ✅ para resultado final).
Cores e contraste: mantenha o texto principal claro (ex.: ciano/neon) sobre fundo escuro para legibilidade; destaque resultados com verde-limão para sucesso.
Tipografia: para passos e blocos de decodificação, use uma fonte monoespaçada (ex.: "Courier New" ou "Roboto Mono") para alinhar os códigos e facilitar leitura técnica.
Limitações, avisos e próximos passos ⚠️

A heurística cobre a maioria dos casos ASCII simples, mas mensagens malformadas ou codificações multi-byte (UTF-8 com caracteres acentuados complexos) exigirão ajuste da lógica.
Letras acentuadas em ISO/UTF-8 podem não mapear para um único código decimal ASCII simples; se precisar suportar acentuação nativa, definir um padrão de codificação (ex.: Latin-1) e adaptar a lógica.
Em casos ambíguos, implementar um modo "força bruta" que tenta todas as divisões plausíveis e valida resultados contra um dicionário de palavras pode melhorar a acurácia.
Registrar avisos no console quando a heurística fizer fallback para divisão pela metade ajuda na depuração.
Por que o script foi construído assim (racional do design) 🧩

Simplicidade e previsibilidade: inverter a lista e operar em pares é determinístico.
Robustez: a heurística de divisão prioriza formatações que resultam em códigos ASCII imprimíveis, reduzindo resultados não textuais.
Transparência: armazenar e exibir passos intermediários facilita detectar quando uma entrada está malformada e por quê.
Escalabilidade: a abordagem permite facilmente adicionar heurísticas extras (dicionários, probabilidades de letras, regras de idioma) sem quebrar a arquitetura.
Checklist rápido antes de testar ✅

Use uma fonte moderna na UI para melhor leitura.
Forneça entradas no formato: números separados por vírgula (sem colchetes) ou com colchetes — o parser remove colchetes automaticamente.
Preferir pares bem definidos (cada número representando exatamente dois códigos ASCII).
Para textos com acentos, considere padronizar codificação antes de gerar pares.
