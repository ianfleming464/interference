import { workspaces } from './workspaces'

export default function WorkspaceHeading({ path }: { path: keyof typeof workspaces }) {
  const { label, purpose } = workspaces[path]

  return (
    <div className="workspace-heading">
      <p className="workspace-purpose">{purpose}</p>
      <h1 id="view-title">{label}</h1>
    </div>
  )
}
