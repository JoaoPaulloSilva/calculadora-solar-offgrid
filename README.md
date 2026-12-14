# Calculadora Solar Off-Grid ☀️🔋

Calculadora web que dimensiona um sistema solar off-grid a partir dos aparelhos que você quer ligar: estima o consumo em Wh/dia e indica quantas **baterias de 12V 100Ah** (chumbo ou lítio) e quantos **painéis de 450W** são necessários.

Nasceu dos vídeos do canal **Energia Solar na Prática** — a conta da geladeira ligada 24h (4 baterias comuns ou 2 de lítio) virou ferramenta.

## Como usar
Abra o `index.html` no navegador (ou a página publicada no GitHub Pages), marque os aparelhos, escolha o tipo de bateria e os dias de autonomia.

## Premissas
- Bateria chumbo 12V 100Ah: 50% da carga utilizável (600 Wh úteis)
- Bateria lítio 12V 100Ah: 90% utilizável (1.080 Wh úteis)
- Perdas do inversor/sistema: 10%
- Painel de 450W com ~5h de sol bom/dia e 20% de perdas do sistema

## Estrutura
- `index.html` — interface
- `calc.js` — lógica de dimensionamento pura e testável (`dimensionar()`), sem dependências

## Aviso
Estimativa educacional. Motores (geladeira, bomba) exigem inversor senoidal pura com pico de partida adequado. Instalação por profissional qualificado.

---
Feito por [João Paulo Moreira](https://github.com/JoaoPaulloSilva) — Desenvolvedor Full Stack (TypeScript · Node.js · React/Next.js · SQL · Python)
