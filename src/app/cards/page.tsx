import type { Metadata } from 'next'
import CardExperience from '../../cards/CardExperience'
import WorkspaceHeading from '../WorkspaceHeading'
import { workspaces } from '../workspaces'

export const metadata: Metadata = { title: workspaces['/cards'].label }

export default function CardsPage() {
  return (
    <>
      <WorkspaceHeading path="/cards" />
      <CardExperience />
    </>
  )
}
