# Simulador de Financiamento Imobiliário

Biblioteca aberta, sem dependências, para simular financiamento imobiliário brasileiro nos sistemas SAC e PRICE, com cenários de taxa.

Criada por Issac Schulz Junior, corretor e fundador da SB Investimentos Imobiliários, Curitiba. Uso real: orientação de compradores antes da visita, sem promessa de aprovação bancária.

## Uso
```js
import { simular, cenarios } from './src/simulador.js';
const r = simular({ valorImovel: 735000, entrada: 147000, taxaAnual: 0.105, meses: 360, sistema: 'SAC' });
console.log(r.primeiraParcela, r.ultimaParcela, r.totalJuros);
console.log(cenarios({ valorImovel: 735000, entrada: 147000, meses: 360 }));
```

## Testes
`npm test`

## Limites
Não inclui seguros, TR, taxas administrativas nem avaliação do imóvel. Simulação educacional, não proposta de crédito.

MIT.
