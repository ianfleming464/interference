import type { ClassicCard } from './deck'

export function drawCard(
  deck: ClassicCard[],
  currentId?: string,
  random: () => number = Math.random,
): ClassicCard | null {
  const candidates = deck.filter((card) => card.id !== currentId)
  if (candidates.length === 0) return null
  return candidates[Math.floor(random() * candidates.length)] ?? null
}
