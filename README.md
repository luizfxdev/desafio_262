README — Decodificador de Mensagem Alienígena 👽🚀

Visão geral 🎯

Este projeto decodifica transmissões numéricas onde cada número é a concatenação decimal de dois códigos ASCII (cada par representa exatamente dois caracteres). A transmissão chega com os pares na ordem invertida; o decodificador reverte a ordem, separa cada número em dois códigos ASCII válidos e reconstrói a mensagem legível. Este README explica a lógica, exemplos, heurísticas, instruções de uso e como aplicar uma fonte melhor na interface.

Objetivo do desafio 🧠

Receber uma sequência de números (ex.: 10897, 72111) onde cada número é a concatenação de dois códigos ASCII.
Inverter a ordem dos conjuntos numéricos (entrada vem invertida).
Para cada conjunto (após inverter), separar o número em dois códigos ASCII válidos e convertê-los em caracteres.
Concatenar os pares decodificados na ordem correta para obter a mensagem final.
Por que a separação é necessária? 🔍

Códigos ASCII imprimíveis úteis estão no intervalo decimal 32–126.
Um caractere ASCII pode ter 2 ou 3 dígitos (ex.: 72 → 'H', 111 → 'o').
Concatenar dois códigos gera números com 4, 5 ou 6 dígitos. A posição correta da divisão depende do comprimento e dos valores numéricos, então precisamos de uma heurística para dividir corretamente.
Heurística de separação (detalhada) 🛠️

Converter o número concatenado para string (ex.: 72111 → "72111").

Para cada número (já com a ordem invertida corrigida), testar divisões plausíveis:
Comprimento 4: 2+2 (ex.: 6797 → 67 + 97).
Comprimento 5: priorizar 2+3 quando a primeira parte (2 dígitos) esteja em 32–99 e a segunda (3 dígitos) em 100–126; caso contrário testar 3+2.
Comprimento 6: normalmente 3+3 (ex.: 111114 → 111 + 114).
Validar se ambos os códigos resultantes estão no intervalo imprimível (32–126).

Se houver ambiguidade (duas divisões válidas), preferir a que produz caracteres mais plausíveis (por exemplo, letras minúsculas quando o contexto for uma palavra natural).

Se nenhuma divisão gerar códigos imprimíveis, usar divisão pela metade como fallback e sinalizar aviso para inspeção manual.
Processo passo a passo (fluxo) 🔁

Entrada (string): limpar colchetes/espaços, separar por vírgula e converter em inteiros.
Inverter array de números (reverse).
Para cada número invertido: aplicar heurística de divisão, validar códigos, converter com String.fromCharCode e formar o par de caracteres.
Concatenar pares para formar a mensagem final.
Exibir passos detalhados para cada número (original → código1 + código2 → "char1" + "char2" = "par").
Exemplos comprovados ✅

Hola
ASCII: H=72, o=111, l=108, a=97
Pares originais: 72111, 10897
Entrada invertida: 10897, 72111
Processo: inverter → 72111 (72+111 → "Ho"), 10897 (108+97 → "la") → Resultado: Hola
Vida
ASCII: V=86, i=105, d=100, a=97
Pares originais: 86105, 10097
Entrada invertida: 10097, 86105
Processo: inverter → 86105 (86+105 → "Vi"), 10097 (100+97 → "da") → Resultado: Vida
Casa
ASCII: C=67, a=97, s=115, a=97
Pares originais: 6797, 11597
Entrada invertida: 11597, 6797
Processo: inverter → 6797 (67+97 → "Ca"), 11597 (115+97 → "sa") → Resultado: Casa
Amor
ASCII: A=65, m=109, o=111, r=114
Pares originais: 65109, 111114
Entrada invertida: 111114, 65109
Processo: inverter → 65109 (65+109 → "Am"), 111114 (111+114 → "or") → Resultado: Amor
Sol (3 letras, com padding)
Estratégia: usar espaço (32) como padding para formar par do último caractere.
Pares: "So" → 83111, "l " → 10832
Entrada invertida: 10832, 83111 → inverter → 83111 (83+111 → "So"), 10832 (108+32 → "l ") → Resultado: "Sol " (com espaço)
Sequências de teste recomendadas 🧪

Hola: 10897, 72111
Vida: 10097, 86105
Casa: 11597, 6797
Amor: 111114, 65109
Sol (com espaço): 10832, 83111
Erros comuns e como corrigi-los ⚠️

Dividir 5 dígitos como 3+2 quando a correta é 2+3 (ex.: 72111 deve ser 72+111, não 721+11).
Não validar faixa ASCII (gera caracteres de controle ou símbolos estranhos).
Não considerar padding para mensagens com número ímpar de caracteres.
Entrada com tokens não numéricos: o parser deve lançar erro claro.
Decisões de implementação do script.js (racional) 🧩

Primeiro passo: inverter a lista de números (a entrada vem invertida por definição do desafio).
Heurística robusta para divisão: testar 2+3 e 3+2, priorizando a combinação que gere códigos ASCII imprimíveis.
Exibir passos detalhados para transparência e debug.
Fallback explícito caso nenhuma divisão válida seja encontrada (divisão pela metade e log de aviso).
Validar valores antes de converter para evitar caracteres de controle.
Como aplicar uma fonte melhor no README/UI (sugestão visual) 🎨
