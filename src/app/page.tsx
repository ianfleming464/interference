import type { Metadata } from 'next'
import Link from 'next/link'
import WorkspaceHeading from './WorkspaceHeading'
import { workspaces } from './workspaces'

export const metadata: Metadata = { title: `${workspaces['/'].label} · Interference` }

export default function StudioPage() {
  return (
    <>
      <WorkspaceHeading path="/" />
      <section className="studio-surface" aria-labelledby="studio-status">
        <h2 id="studio-status">Studio Companion is in development</h2>
        <Link href="/cards">Open creative constraint cards</Link>
      </section>
    </>
  )
}
