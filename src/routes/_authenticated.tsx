import { Outlet, createFileRoute } from '@tanstack/react-router'
import Header from '../components/Header'

export const Route = createFileRoute('/_authenticated')({
  component: () => (
    <div className='flex w-screen h-screen'>
      <Header />
      <main className="h-full flex-1 overflow-auto bg-beige-100 pb-24 md:pb-0">
        <Outlet />
      </main>
    </div>
  ),
})