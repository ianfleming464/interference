import type { Metadata } from 'next'
import WorkspaceHeading from './WorkspaceHeading'
import { workspaces } from './workspaces'

export const metadata: Metadata = { title: `${workspaces['/'].label} · Interference` }

export default function StudioPage() {
  return <WorkspaceHeading path="/" />
}
