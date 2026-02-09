import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <p className='text-blue-300 p-8'>Welcome to the dashboard</p>
}
