// Calculadora Solar Off-Grid — lógica pura (testável)
// Premissas alinhadas aos vídeos do canal Energia Solar na Prática:
// - bateria chumbo 12V 100Ah: 50% utilizável; lítio 12V 100Ah: 90% utilizável
// - perdas do inversor/sistema: 10%
// - painel de referência: 450W, ~5h de sol bom/dia

function dimensionar({ whDia, tipoBateria = 'chumbo', autonomiaDias = 1, painelW = 450, horasSol = 5 }) {
  if (!(whDia > 0)) throw new Error('whDia deve ser positivo');
  const utilizavel = tipoBateria === 'litio' ? 0.9 : 0.5;
  const whBateriaUtil = 12 * 100 * utilizavel; // por bateria 100Ah
  const whNecessario = (whDia * autonomiaDias) * 1.1; // +10% de perdas do inversor/sistema
  const baterias = Math.ceil(whNecessario / whBateriaUtil);
  const whPainelDia = painelW * horasSol * 0.8; // 20% de perdas do sistema
  const paineis = Math.max(1, Math.ceil(whDia / whPainelDia));
  return { whDia, whNecessario: Math.round(whNecessario), baterias, paineis, whBateriaUtil };
}

const APARELHOS = [
  { nome: 'Geladeira', whDia: 1900, nota: '~56 kWh/mês, ligada 24h' },
  { nome: 'TV LED 43" (4h)', whDia: 320, nota: '80W × 4h' },
  { nome: 'Iluminação LED (5 lâmpadas, 5h)', whDia: 225, nota: '9W × 5 × 5h' },
  { nome: 'Roteador + modem (24h)', whDia: 240, nota: '10W × 24h' },
  { nome: 'Ventilador (8h)', whDia: 480, nota: '60W × 8h' },
  { nome: 'Máquina de lavar (1 ciclo)', whDia: 500, nota: 'estimativa por ciclo' },
  { nome: 'Notebook (8h)', whDia: 400, nota: '50W × 8h' },
];

if (typeof module !== 'undefined') module.exports = { dimensionar, APARELHOS };
