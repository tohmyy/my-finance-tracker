import { Link } from '@tanstack/react-router'

import { useState } from 'react'
import { Home, Menu, X, Hamburger, LogIn, HomeIcon, HouseIcon, ArrowDownUpIcon, ChartPieIcon, ReceiptTextIcon, DollarSign, ArrowRightIcon, ArrowLeftIcon, DoorClosed } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <>
      {/* <header className="hidden md:flex h-full p-4 items-center bg-gray-800 text-white shadow-lg">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 hover:bg-gray-700 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
        <h1 className="ml-4 text-xl font-semibold">
          <Link to="/">
            <img
              src="/tanstack-word-logo-white.svg"
              alt="TanStack Logo"
              className="h-10"
            />
          </Link>
        </h1>
      </header> */}

{/* Mobile header */}

      <header className="fixed inset-x-0 bottom-0 z-50 flex h-20 md:hidden justify-around rounded-t-2xl bg-gray-900 pt-3 text-gray-300 shadow-lg">

        <Link 
          to="/dashboard"
            className="group flex flex-col items-center gap-1 py-1 px-3 border-b-secondary-green hover:text-gray-100 transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link flex flex-col items-center gap-1 p-1 rounded-t-lg border-b-4 border-b-secondary-green hover:bg-gray-300 transition-colors mb-2 bg-beige-100',
            }}
          >
          <HouseIcon size={20} className=' group-hover:text-gray-100 text-gray-300 in-[.active-link]:text-secondary-green'/>
          <span className="hidden sm:inline font-bold in-[.active-link]:text-gray-900 group-hover:text-gray-100">Overview</span>
        </Link>
        <Link 
          to="/transactions"
            className="group flex flex-col items-center gap-1 py-1 px-3 border-b-secondary-green hover:text-gray-100 transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link flex flex-col items-center gap-1 p-1 rounded-t-lg border-b-4 border-b-secondary-green hover:bg-gray-300 transition-colors mb-2 bg-beige-100',
            }}
          >
          <ArrowDownUpIcon size={20} className='text-gray-300 group-hover:text-gray-100 in-[.active-link]:text-secondary-green in-[.active-link]:group-hover:text-secondary-green'/>
          <span className="hidden sm:inline font-bold in-[.active-link]:text-gray-900 group-hover:text-gray-100">Transactions</span>
        </Link>
        <Link 
          to="/budgets"
            className="group flex flex-col items-center gap-1 py-1 px-3 border-b-secondary-green hover:text-gray-100 transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link flex flex-col items-center gap-1 p-1 rounded-t-lg border-b-4 border-b-secondary-green hover:bg-gray-300 transition-colors mb-2 bg-beige-100',
            }}
          >
          <ChartPieIcon size={20} className='text-gray-300 group-hover:text-gray-100 in-[.active-link]:text-secondary-green in-[.active-link]:group-hover:text-secondary-green'/>
          <span className="hidden sm:inline font-bold in-[.active-link]:text-gray-900 group-hover:text-gray-100">Budgets</span>
        </Link>
        <Link 
          to="/pots"
            className="group flex flex-col items-center gap-1 py-1 px-3 border-b-secondary-green transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link group flex flex-col items-center gap-1 p-1 rounded-t-lg border-b-4 border-b-secondary-green hover:bg-gray-300 transition-colors mb-2 bg-beige-100',
            }}
          >
          <DollarSign size={20} className='text-gray-300 group-hover:text-gray-100 in-[.active-link]:text-secondary-green in-[.active-link]:group-hover:text-secondary-green'/>
          <span className="hidden sm:inline font-bold in-[.active-link]:text-gray-900 group-hover:text-gray-100">Pots</span>
        </Link>
        <Link 
          to="/recurring-bills"
            className="group flex flex-col items-center gap-1 py-1 px-3 transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link group flex flex-col items-center gap-1 p-1 rounded-t-lg border-b-4 border-b-[#277C78] hover:bg-gray-300 transition-colors mb-2 bg-beige-100',
            }}
          >
          <ReceiptTextIcon size={20} className='text-gray-300 group-hover:text-gray-100 in-[.active-link]:text-secondary-green in-[.active-link]:group-hover:text-secondary-green'/>
          <span className="hidden sm:inline font-bold text-gray-300 group-hover:text-gray-100 in-[.active-link]:text-gray-900">Recurring Bills</span>
        </Link>

      </header>


{/* Desktop menu */}

      <aside
        className={`hidden md:flex relative top-0 left-0 h-screen bg-gray-900 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex-col ${
          // isOpen ? 'translate-x-0 ' : '-translate-x-full'
          isOpen ? 'w-75 ' : 'w-24 items-center'
        } rounded-tr-2xl rounded-br-2xl`}
      >
        <div className="flex items-center justify-between py-10 px-8 border-b border-gray-700">
          {/* <h2 className={`text-xl font-bold ${isOpen ? "" : "hidden"}`}>Navigation</h2> */}
         { 
          <img src={isOpen?"/images/finance-Logo.svg" : "/images/finance-mini-Logo.svg"} alt="Finance Logo" />
         }
          {/* <img
              src="/tanstack-word-logo-white.svg"
              alt="TanStack Logo"
              className="h-10"
            /> */}

        </div>

        <nav className={`flex-1 ${isOpen?"py-4 pr-4": "p-4"} overflow-y-auto`}>
          <Link
            to="/"
            className="group flex items-center gap-3 p-3 rounded-r-lg transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                "active-link group flex items-center gap-3 p-3 rounded-r-lg border-l-4 border-l-[#277C78] bg-[#F8F4F0] hover:bg-white font-bold transition-colors mb-2",
            }}
          >
            <HouseIcon size={25} className="shrink-0 text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-[#277C78]"/>
            <span className={`font-medium text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-black ${isOpen ? "" : "hidden"}`}>Overview</span>
          </Link>

          <Link
            to="/transactions"
            className="group flex items-center gap-3 p-3 rounded-r-lg transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link group flex items-center gap-3 p-3 rounded-r-lg border-l-4 border-l-[#277C78] bg-[#F8F4F0] hover:bg-white font-bold transition-colors mb-2',
            }}
          >
            <ArrowDownUpIcon size={25} className='shrink-0 text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-[#277C78]'/>
            <span className={`font-medium text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-black ${isOpen ? "" : "hidden"}`}>Transactions</span>
          </Link>
          <Link
            to="/budgets"
            className="group flex items-center gap-3 p-3 rounded-r-lg transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link group flex items-center gap-3 p-3 rounded-r-lg border-l-4 border-l-[#277C78] bg-[#F8F4F0] hover:bg-white font-bold transition-colors mb-2',
            }}
          >
            <ChartPieIcon size={20} className="shrink-0 text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-[#277C78]"/>
            <span className={`font-medium text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-black ${isOpen ? "" : "hidden"}`}>Budgets</span>
          </Link>
          <Link
            to="/pots"
            className="group flex items-center gap-3 p-3 rounded-r-lg transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link group flex items-center gap-3 p-3 rounded-r-lg border-l-4 border-l-[#277C78] bg-[#F8F4F0] hover:bg-white font-bold transition-colors mb-2',
            }}
          >
            <DollarSign size={25} className="shrink-0 text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-[#277C78]"/>
            <span className={`font-medium text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-black ${isOpen ? "" : "hidden"}`}>Pots</span>
          </Link>
          <Link
            to="/recurring-bills"
            className="group flex items-center gap-3 p-3 rounded-r-lg transition-colors mb-2 cursor-pointer"
            activeProps={{
              className:
                'active-link group flex items-center gap-3 p-3 rounded-r-lg border-l-4 border-l-[#277C78] bg-[#F8F4F0] hover:bg-white font-bold transition-colors mb-2',
            }}
          >
            <ReceiptTextIcon size={25} className="shrink-0 text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-[#277C78]"/>
            <span className={`font-medium text-gray-300 group-hover:text-gray-100 [.active-link_&]:text-black ${isOpen ? "" : "hidden"}`}>Recurring Bills</span>
          </Link>

          {/* Demo Links Start */}

          {/* Demo Links End */}
        </nav>

        <nav className="py-4 px-4 flex flex-col my-6 overflow-y-auto">
          {/* <Link
            to="/auth/login"

            className="flex items-center gap-3 p-3 hover:bg-gray-800 transition-colors mb-2"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 bg-cyan-600 hover:bg-cyan-700 transition-colors mb-2',
            }}
          >
            <LogIn size={20} />
            <span className="font-medium">Login</span>
          </Link> */}
          <Link to='/auth/login'>
            <button className='py-2 text-gray-300 hover:text-gray-100 transition-colors cursor-pointer'>
              <div className='flex gap-2'>

                <DoorClosed size={24}/>
                <span className={`font-medium ${isOpen ? "" : "hidden"}`}>
                  Sign Out
                </span>
              </div>
            </button>
          </Link>

          <button
          onClick={() => setIsOpen(!isOpen)}
          className=" py-2 text-gray-300 hover:text-gray-100 transition-colors cursor-pointer"
          aria-label="Open menu"
        >{
          isOpen ? 
          <div className='flex gap-2'>
            <ArrowLeftIcon size={24}/> 
            <span className={`font-medium ${isOpen ? "" : "hidden"}`}>Minimize Menu</span> 
          </div>        
          :

              <ArrowRightIcon size={24}/> 

          }
        </button>

          {/* Demo Links Start */}

          {/* Demo Links End */}
        </nav>

      </aside>
    </>
  )
}
