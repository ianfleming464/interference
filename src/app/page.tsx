import type { Metadata } from 'next'
import WorkspaceHeading from './WorkspaceHeading'
import WorkspacePlaceholder from './WorkspacePlaceholder'
import { workspaces } from './workspaces'

export const metadata: Metadata = { title: `${workspaces['/'].label} · Interference` }

export default function StudioPage() {
  return (
    <>
      <WorkspaceHeading path="/" />
      <WorkspacePlaceholder
        title="No active experiment"
        availability="Session configuration and experiment generation are not available yet."
      />
    </>
  )
}
