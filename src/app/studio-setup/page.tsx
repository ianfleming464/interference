import type { Metadata } from 'next'
import WorkspaceHeading from '../WorkspaceHeading'
import WorkspacePlaceholder from '../WorkspacePlaceholder'
import { workspaces } from '../workspaces'

export const metadata: Metadata = { title: workspaces['/studio-setup'].label }

export default function StudioSetupPage() {
  return (
    <>
      <WorkspaceHeading path="/studio-setup" />
      <WorkspacePlaceholder
        title="Inventory is not available yet"
        availability="Equipment editing and recommendation restrictions will be configured here."
      />
    </>
  )
}
