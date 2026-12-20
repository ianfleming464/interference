import type { Metadata } from 'next'
import WorkspaceHeading from '../WorkspaceHeading'
import WorkspacePlaceholder from '../WorkspacePlaceholder'
import { workspaces } from '../workspaces'

export const metadata: Metadata = { title: workspaces['/library'].label }

export default function LibraryPage() {
  return (
    <>
      <WorkspaceHeading path="/library" />
      <WorkspacePlaceholder
        title="No saved experiments"
        availability="Saving experiments and session notes is not available yet. Pinned cards are kept with the card deck."
      />
    </>
  )
}
