import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/recurring-bills/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/recurring-bills/"!</div>
}
