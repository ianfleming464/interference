import Link from 'next/link'

export default function WorkspacePlaceholder({ title, availability }: { title: string; availability: string }) {
  return (
    <section className="studio-surface" aria-labelledby="empty-title">
      <h2 id="empty-title">{title}</h2>
      <p>{availability}</p>
      <Link href="/cards">Open creative constraint cards</Link>
    </section>
  )
}
