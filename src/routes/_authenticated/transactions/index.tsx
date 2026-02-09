import { Input } from '@/components/ui/input'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { createFileRoute, useSearch } from '@tanstack/react-router'

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
  PopoverDescription,
  PopoverTitle,
  PopoverHeader
} from "@/components/ui/popover"

import {getPaginationRowModel, useReactTable, type TableOptions} from '@tanstack/react-table'

export const Route = createFileRoute('/_authenticated/transactions/')({
  component: RouteComponent,
})


import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  
} from "@tanstack/react-table"

import { useState, type JSX } from 'react'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { ArrowDownNarrowWideIcon, FilterIcon, SearchIcon } from 'lucide-react'
import { Field } from '@/components/ui/field'

type Transactions = {
  id:number
  receipient: string
  category: string
  transaction_date: string
  amount: string
  profile_url: string
}

const data: Transactions[] = [
  {id:1, receipient: "Emma Richardson", category:"General", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 1.jpg" },
  {id:2, receipient: "Sun Park", category:"General", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 2.jpg" },
  {id:3, receipient: "Liam Hughes", category:"Groceries", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 3.jpg" },
  {id:4, receipient: "Ethan Clark", category:"Dining Out", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 4.jpg" },
  {id:5, receipient: "James Thompson", category:"Bills", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 5.jpg" },
  {id:6, receipient: "Yuna Kim", category:"Dining Out", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 6.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
  {id:7, receipient: "Mason Martinez ", category:"Lifestyle", transaction_date:"19 Aug 2024", amount: "75.50", profile_url:"/images/person/Person 7.jpg" },
]

const columns: ColumnDef<Transactions>[] = [
  {
    accessorKey: "receipient",
    header: "Receipient/Sender",
    cell:({getValue, row}) => {
      const recipient_profile =  row.original.profile_url
      return (
        <div className='flex items-center gap-2'>
        <img src={`${recipient_profile}`} alt="" className='h-8 w-8 rounded-[50%]'/>
        <span className='font-semibold'>{getValue<string>()}</span>
      </div>
      )
      }
    
  },
  {
    accessorKey: "category",
    header: "Category",
    cell:({getValue}) => (
        <span className='text-gray-500'>{getValue<string>()}</span>
      )
      
  },
  {
    accessorKey: "transaction_date",
    header: "Transaction Date",
    cell:({getValue}) => (
        <span className='text-gray-500'>{getValue<string>()}</span>
      )
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell:({getValue, row}) => {
      const recipient_id =  row.original.id
      return (
        <div className='flex items-center'>
        { recipient_id % 2 == 0 ? <span>+</span>:<span>-</span>}
        <span className={`font-semibold ${recipient_id % 2 == 0 ? "text-secondary-green" : "text-red-700"}`}>{getValue<string>()}</span>
      </div>
      )
      }
  }
]



export default function SimpleTable(): JSX.Element {

  const [pagination, setPagination] = useState({
  pageIndex: 0,
  pageSize:10
})

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    // onPaginationChange: setPagination,
    // state:{
    //   pagination
    // },
    initialState:{
      pagination:{
        pageIndex:0,
        pageSize:10
      }
    }
  })

type ItemType = {
  id?:Number 
  label:String
  value:String | null
}

  const items:ItemType[] = [
  { label: "Select a fruit", value: null },
  { id:1, label: "Apple", value: "apple" },
  { id:2, label: "Banana", value: "banana" },
  { id:3, label: "Blueberry", value: "blueberry" },
  { id:4, label: "Grapes", value: "grapes" },
  { id:5, label: "Pineapple", value: "pineapple" },
]

type SortOption = "date" | "amount" | "category"



  return (
    <div className='bg-white p-8'>
    <div className='flex justify-between'>
      <Field className='justify-start max-w-80'>
        <InputGroup>
          <InputGroupInput id="input-group-search" placeholder='Search transaction' className='placeholder'/>
          <InputGroupAddon align="inline-end" className='cursor-pointer'>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <div className='flex  items-center justify-end gap-4 text-gray-500 hidden lg:flex'>
        

        <Field orientation={'horizontal'} className=' gap-2 w-40'>
          <p className='text-small whitespace-nowrap'>Sort by</p>
        
          <Select>
                    <SelectTrigger className="w-full max-w-48">
                      <SelectValue defaultValue={'date'}/>
                    </SelectTrigger>
                    <SelectContent align='end'>
                      <SelectGroup>
                        <SelectLabel >All</SelectLabel>
                        <SelectItem value='date'>Date</SelectItem>
                        <SelectItem value='amount'>Amount</SelectItem>
                        <SelectItem value='category'>Category</SelectItem>


                      </SelectGroup>
                    </SelectContent>
          </Select>
        </Field>

        <Field orientation={'horizontal'} className=' items-center gap-2 w-40 '>
          <p className='text-small'>Category</p>
            <Select items={items}>
              <SelectTrigger className="w-full max-w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Fruits</SelectLabel>
                    {items.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        
      </div>

        <div className=' items center justify-end flex lg:hidden gap-4'>
          <Popover>
            <PopoverTrigger asChild>
              <ArrowDownNarrowWideIcon fill='#000' className='block lg:hidden' />
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Title</PopoverTitle>
                <PopoverDescription>Description text here.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <FilterIcon fill='#000' className='block lg:hidden' />
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Title</PopoverTitle>
                <PopoverDescription>Description text here.</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>

  

    </div>
    <div className='py-4'>
      <Table className=" border-0 w-full">
        <TableHeader>





          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id} className='border-0'>
              {headerGroup.headers.map(header => (
                <TableHead  key={header.id} className="border-0 p-2 text-left text-[12px] text-gray-500">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody >
          {table.getRowModel().rows.map(row => (
            <TableRow  key={row.id} className='border-0'>
              {row.getVisibleCells().map(cell => (
                <TableCell key={cell.id} className="border-0 p-4">
                  {
                  flexRender( 
                    cell.column.columnDef.cell,
                    cell.getContext()
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>



      </Table>
    </div>
    <Pagination className='w-full' >
      <PaginationContent className='flex w-full'>
        <div className='flex flex-1'>
          <PaginationItem>
            <PaginationPrevious href="#" onClick={()=>table.previousPage()}/>
          </PaginationItem>
        </div>
        <div className='flex justify-center gap-2'>
          <PaginationItem>
            <PaginationLink href="#" onClick={()=>table.firstPage()}  isActive>1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" >
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <Popover>
            <PopoverTrigger asChild>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            </PopoverTrigger>
            <PopoverContent className='w-40' >

            </PopoverContent>
          </Popover>
        </div>
        <div className='flex flex-1 justify-end'>

          <PaginationItem>
            <PaginationNext href="#" onClick={()=>table.nextPage()} />
          </PaginationItem>
        </div>
      </PaginationContent>
    </Pagination>

        </div>
  )
}



function RouteComponent() {
  return <div className='h-screen w-full p-8'>
    <p className='text-large font-bold'>Transactions</p>
    
    <SimpleTable/>
    
    </div>
}
