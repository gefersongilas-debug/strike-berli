/**
 * Pacotes e preços.
 *
 * Fonte: tabela "Combos e Valores" enviada pela Roseli em 08/12/2026 (combos e pista).
 * tests/unit/precos.test.ts trava estes valores; detalhes em docs/FONTES-PRECOS.md.
 * Mudou preço? Atualize aqui E no teste, citando a fonte e a data.
 *
 * Nomes dos combos: os da Strike (Kétlen, grupo de WhatsApp, 16/11/2026). O de salgados
 * e doces é o "Combo Aniversário"; o de hambúrguer é o "Combo Festa". Não existe
 * "Combo Burger": o nome antigo do site gerava pedido de combo que a casa não tem.
 */

export type DayKey = 'semana' | 'sexta' | 'sabado'

export const DAYS: Array<{ key: DayKey; label: string; short: string }> = [
  { key: 'semana', label: 'Segunda a quinta', short: 'Seg–Qui' },
  { key: 'sexta', label: 'Sexta', short: 'Sexta' },
  { key: 'sabado', label: 'Sábado', short: 'Sábado' },
]

export interface Package {
  id: string
  name: string
  /** Para quem o pacote foi pensado. */
  idealFor: string
  items: string[]
  /** Preço cheio → preço do pacote, por dia. */
  prices: Record<DayKey, { from: number; to: number }>
  /** Horas de boliche (1 pista). Com o preço da pista do Eleven Tickets, explica o "de". */
  hours: number
  /** Como o card chama o que vem além da pista. */
  extrasLabel: string
  highlight?: boolean
  /** Selo do card. Só use texto que seja fato (não "mais vendido" sem dado). */
  badge?: string
}

export const PACKAGES: Package[] = [
  {
    id: 'aniversario',
    name: 'Combo Aniversário',
    idealFor: 'Aniversário e confraternização',
    items: [
      '2 horas de boliche',
      '100 salgados e 50 doces',
      '10 refris ou 2 torres de chopp Imigração de 1,5 L',
      '10 fichas de game',
      '1 partida de realidade virtual para 2',
      '2 entradas cortesia',
    ],
    prices: {
      semana: { from: 613, to: 521 },
      sexta: { from: 653, to: 555 },
      sabado: { from: 713, to: 606 },
    },
    hours: 2,
    extrasLabel: 'Salgados, doces, bebida, fichas, VR e 2 entradas',
    highlight: true,
    badge: 'Ideal para aniversário',
  },
  {
    id: 'festa',
    name: 'Combo Festa',
    idealFor: 'Happy hour e turma de amigos',
    items: [
      '2 horas de boliche',
      '10 hambúrgueres (carne ou frango) com fritas',
      '10 refris ou 2 torres de chopp Imigração de 1,5 L',
      '10 fichas de game',
      '1 partida de realidade virtual para 2',
      '2 entradas cortesia',
    ],
    prices: {
      semana: { from: 708, to: 602 },
      sexta: { from: 748, to: 636 },
      sabado: { from: 808, to: 687 },
    },
    hours: 2,
    extrasLabel: 'Hambúrgueres, fritas, bebida, fichas, VR e 2 entradas',
  },
  {
    id: 'confraternizacao',
    name: 'Confraternização',
    idealFor: 'Equipe, turma ou família',
    items: [
      '1 hora de boliche',
      '1 fritas média ou 1 porção de mini pastéis (25 un)',
      '4 refris ou 1 torre de chopp Imigração de 1,5 L',
      '1 partida de realidade virtual para 2',
      '1 hora de sinuca',
      '2 entradas cortesia',
    ],
    prices: {
      semana: { from: 288, to: 245 },
      sexta: { from: 318, to: 270 },
      sabado: { from: 358, to: 304 },
    },
    hours: 1,
    extrasLabel: 'Petisco, bebida, VR, sinuca e 2 entradas',
  },
  {
    id: 'happy-hour',
    name: 'Happy Hour',
    idealFor: 'Fim de expediente com os amigos',
    items: [
      '1 hora de boliche',
      '1 torre de chopp Imigração de 1,5 L',
    ],
    prices: {
      semana: { from: 144, to: 122 },
      sexta: { from: 164, to: 139 },
      sabado: { from: 194, to: 165 },
    },
    hours: 1,
    extrasLabel: 'Torre de chopp 1,5 L',
  },
  {
    id: 'happy-hour-turbo',
    name: 'Happy Hour Turbo',
    idealFor: 'Mais tempo de pista e mais chopp',
    items: [
      '2 horas de boliche',
      '1 torre de chopp Imigração de 2,5 L',
    ],
    prices: {
      semana: { from: 263, to: 224 },
      sexta: { from: 303, to: 258 },
      sabado: { from: 363, to: 309 },
    },
    hours: 2,
    extrasLabel: 'Torre de chopp 2,5 L',
  },
]

/** Pista avulsa (1 hora, até 12 pessoas), tabela de 08/12/2026. A taxa do site de reservas é 10% à parte. */
export const LANE_PRICES: Record<DayKey, number> = { semana: 89, sexta: 109, sabado: 139 }
export const LANE_FEE_PCT = 10
export const PEOPLE_PER_LANE = 12
export const LANES = 4

/**
 * Quebra do preço "de" (o "separado" da tabela): pista × horas + o restante, que são os
 * itens. Nos combos o valor dos itens não muda com o dia; na Confraternização muda
 * (199 / 209 / 219), conforme a tabela — a confirmar com a Roseli.
 */
export function priceBreakdown(p: Package, day: DayKey) {
  const lane = LANE_PRICES[day] * p.hours
  const extras = p.prices[day].from - lane
  return { lane, extras, separate: p.prices[day].from, pack: p.prices[day].to, saving: p.prices[day].from - p.prices[day].to }
}

export function brl(n: number): string {
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
}
