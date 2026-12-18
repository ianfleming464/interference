import { describe, expect, it } from 'vitest'
import { classicDeck } from './deck'
import { drawCard } from './drawCard'

describe('classic deck', () => {
  it('ships at least 60 distinct prompts with permanent unique IDs and internal categories', () => {
    expect(classicDeck.length).toBeGreaterThanOrEqual(60)
    expect(new Set(classicDeck.map((card) => card.id)).size).toBe(classicDeck.length)
    expect(new Set(classicDeck.map((card) => card.text)).size).toBe(classicDeck.length)
    for (const card of classicDeck) {
      expect(card.id.trim()).not.toBe('')
      expect(card.text.trim()).not.toBe('')
      expect(['Perspective', 'Limitation', 'Technique', 'Decay', 'Distance']).toContain(card.category)
    }
    for (const category of ['Perspective', 'Limitation', 'Technique', 'Decay', 'Distance']) {
      expect(classicDeck.some((card) => card.category === category)).toBe(true)
    }
  })

  it('gives each eligible card one equal interval and never repeats the current card', () => {
    for (const current of classicDeck) {
      const expected = classicDeck.filter((card) => card.id !== current.id)
      const draws = expected.map((_, index) => drawCard(classicDeck, current.id, () => (index + 0.5) / expected.length))
      expect(draws).toEqual(expected)
      expect(draws).not.toContain(current)
    }
  })

  it('can select the first and last cards when there is no current card', () => {
    expect(drawCard(classicDeck, undefined, () => 0)).toEqual(classicDeck[0])
    expect(drawCard(classicDeck, 'removed-card', () => 0.999999)).toEqual(classicDeck.at(-1))
  })

  it('returns no card for an empty deck or a single already-drawn card', () => {
    const card = classicDeck[0]
    if (!card) throw new Error('Test requires a card')
    expect(drawCard([])).toBeNull()
    expect(drawCard([card], card.id)).toBeNull()
    expect(drawCard([card])).toEqual(card)
  })
})
