/**
 * Preços da tabela "Combos e Valores" enviada pela Roseli em 08/12/2026. Se este teste quebrar, alguém mudou
 * um preço: confira a fonte de novo e atualize os dois lugares, com a data.
 */
import { describe, expect, it } from 'vitest'
import { LANE_FEE_PCT, LANE_PRICES, PACKAGES, PEOPLE_PER_LANE, priceBreakdown } from '@/content/packages'

const CONFERIDO = {
  aniversario: { semana: [613, 521], sexta: [653, 555], sabado: [713, 606] },
  festa: { semana: [708, 602], sexta: [748, 636], sabado: [808, 687] },
  confraternizacao: { semana: [288, 245], sexta: [318, 270], sabado: [358, 304] },
  'happy-hour': { semana: [144, 122], sexta: [164, 139], sabado: [194, 165] },
  'happy-hour-turbo': { semana: [263, 224], sexta: [303, 258], sabado: [363, 309] },
} as const

describe('preços conferidos (08/12/2026)', () => {
  it('combos batem com a tabela', () => {
    for (const p of PACKAGES) {
      const ref = CONFERIDO[p.id as keyof typeof CONFERIDO]
      expect(ref, `pacote ${p.id} sem conferência`).toBeDefined()
      for (const day of ['semana', 'sexta', 'sabado'] as const) {
        expect([p.prices[day].from, p.prices[day].to], `${p.id} ${day}`).toEqual(ref[day])
      }
    }
  })

  it('itens do Combo Aniversário batem com a tabela', () => {
    const aniv = PACKAGES.find((p) => p.id === 'aniversario')!
    expect(aniv.name).toBe('Combo Aniversário')
    expect(aniv.items.join(' | ')).toMatch(/100 salgados e 50 doces/)
    expect(aniv.items.join(' | ')).toMatch(/2 entradas cortesia/)
  })

  it('nomes dos combos são os da Strike (16/11/2026): não existe Combo Burger', () => {
    const festa = PACKAGES.find((p) => p.id === 'festa')!
    expect(festa.name).toBe('Combo Festa')
    expect(festa.items.join(' | ')).toMatch(/hambúrgueres/)
    expect(PACKAGES.map((p) => p.name)).not.toContain('Combo Burger')
  })

  it('nenhum pacote promete "para N pessoas" na comida (as fontes não dizem)', () => {
    for (const p of PACKAGES) {
      expect(p).not.toHaveProperty('foodFor')
      for (const it of p.items) expect(it).not.toMatch(/para \d+ pessoas/)
    }
  })

  it('"de" = pista avulsa × horas + itens', () => {
    // Confraternização: o valor dos itens varia por dia na própria tabela da Roseli.
    const extras = {
      aniversario: [435, 435, 435],
      festa: [530, 530, 530],
      confraternizacao: [199, 209, 219],
      'happy-hour': [55, 55, 55],
      'happy-hour-turbo': [85, 85, 85],
    } as const
    for (const p of PACKAGES) {
      ;(['semana', 'sexta', 'sabado'] as const).forEach((day, i) => {
        const b = priceBreakdown(p, day)
        expect(b.extras, `${p.id} ${day}`).toBe(extras[p.id as keyof typeof extras][i])
        expect(b.lane + b.extras).toBe(p.prices[day].from)
        expect(b.saving).toBeGreaterThan(0)
      })
    }
  })

  it('pista avulsa bate com a tabela', () => {
    expect(LANE_PRICES).toEqual({ semana: 89, sexta: 109, sabado: 139 })
    expect(LANE_FEE_PCT).toBe(10)
    expect(PEOPLE_PER_LANE).toBe(12)
  })
})
