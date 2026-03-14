import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Field } from '@/components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
// import { SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@radix-ui/react-select'
import { createFileRoute } from '@tanstack/react-router'
import { flexRender, getCoreRowModel, getPaginationRowModel, useReactTable, type ColumnDef } from '@tanstack/react-table'
import { ArrowDownNarrowWideIcon, CheckCircleIcon, CircleAlertIcon, CircleCheck, FilterIcon, MessageCircleWarningIcon, Receipt, SearchIcon } from 'lucide-react'
import { useState, useEffect} from "react"

export const Route = createFileRoute('/_authenticated/recurring-bills/')({
  component: RouteComponent,
})

type Transactions = {
  id:number
  bill_title: string
  due_date: string
  amount: string
  profile_url: string
}

const data: Transactions[] = [
  { id: 1, bill_title: "Netflix Subscription", due_date: "Monthly - 2nd", amount: "18.99", profile_url: "/images/person/Person 1.jpg" },
  { id: 2, bill_title: "Electricity Bill", due_date: "Monthly - 5th", amount: "92.40", profile_url: "/images/person/Person 2.jpg" },
  { id: 3, bill_title: "Water Utility", due_date: "Monthly - 10th", amount: "35.20", profile_url: "/images/person/Person 3.jpg" },
  { id: 4, bill_title: "Internet Service", due_date: "Monthly - 12th", amount: "65.00", profile_url: "/images/person/Person 4.jpg" },
  { id: 5, bill_title: "Spotify Premium", due_date: "Monthly - 15th", amount: "9.99", profile_url: "/images/person/Person 5.jpg" },
  { id: 6, bill_title: "Rent Payment", due_date: "Monthly - 1st", amount: "850.00", profile_url: "/images/person/Person 6.jpg" },
  { id: 7, bill_title: "Mobile Phone Plan", due_date: "Monthly - 18th", amount: "45.50", profile_url: "/images/person/Person 7.jpg" },
  { id: 8, bill_title: "Gym Membership", due_date: "Monthly - 20th", amount: "29.99", profile_url: "/images/person/Person 1.jpg" },
  { id: 9, bill_title: "Cloud Storage", due_date: "Monthly - 25th", amount: "4.99", profile_url: "/images/person/Person 2.jpg" },
  { id: 10, bill_title: "Car Insurance", due_date: "Monthly - 28th", amount: "120.75", profile_url: "/images/person/Person 3.jpg" },
]


export function useBreakpoint() {
  const queries = {
    sm: "(min-width: 640px)",
    md: "(min-width: 768px)",
    lg: "(min-width: 1024px)",
    xl: "(min-width: 1280px)",
  }

  const getBreakpoint = () => {
    if (window.matchMedia(queries.xl).matches) return "xl"
    if (window.matchMedia(queries.lg).matches) return "lg"
    if (window.matchMedia(queries.md).matches) return "md"
    if (window.matchMedia(queries.sm).matches) return "sm"
    return "xs"
  }

  const [bp, setBp] = useState(getBreakpoint())

  useEffect(() => {
    const handler = () => setBp(getBreakpoint())
    window.addEventListener("resize", handler)
    return () => window.removeEventListener("resize", handler)
  }, [])

  return bp
}

const columns: ColumnDef<Transactions>[] = [
  {
    accessorKey: "bill_title",
    header: "Bill Title",
    cell:({getValue, row}) => {
      const recipient_profile =  row.original.profile_url

      var m = useBreakpoint()


         return (
        <div className='flex items-center gap-2'>
        <img src={`${recipient_profile}`} alt="" className='h-8 w-8 rounded-[50%]'/>
        <span className='font-semibold'>{getValue<string>()}</span>
      </div>
      )

      }
    
  },

  {
    accessorKey: "due_date",
    header: "Due Date",
    cell:({getValue, row}) => {
      const recipient_id =  row.original.id
      return(
        <div className='flex items-center'>
          <span className={` flex items-center gap-1 justify-center ${recipient_id % 3 == 1 ? "text-secondary-green" : "text-black"}`}>{getValue<string>()}{recipient_id % 3 == 0 ? <CircleAlertIcon className='fill-secondary-red text-white' size={18}/> : recipient_id % 3 == 1 ? <CircleCheck className='fill-secondary-green text-white' size={18}/> : ""}</span>
        </div>
      )}
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell:({getValue, row}) => {
      const recipient_id =  row.original.id
      return (
        <div className='flex justify-start items-center'>
        {/* { recipient_id % 2 == 0 ? <span>+</span>:<span>-</span>} */}
        <span className={`font-semibold flex items-center gap-1 justify-center ${recipient_id % 3 == 0 ? "text-secondary-red"  : "text-black"}`}>${getValue<string>()}</span>
      </div>
      )
      }
  }
]

export const HistoryTable = ()=>{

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

  return (
    <div className='bg-white p-8 rounded-xl'>
    <div className='flex justify-between'>
      <Field className='justify-start max-w-80'>
        <InputGroup>
          <InputGroupInput id="input-group-search" placeholder='Search bills' className='placeholder'/>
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
              <SelectValue defaultValue={'latest'}/>
            </SelectTrigger>
            <SelectContent align='end'>
              <SelectGroup>
                <SelectItem value='latest'>Latest</SelectItem>
                <SelectItem value='amount'>Amount</SelectItem>
                {/* <SelectItem value='category'>Category</SelectItem> */}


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
        <TableHeader className='hidden lg:table-header-group'>





          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id} className='border-0'>
              {headerGroup.headers.map(header => (
                <TableHead  key={header.id} className="border-0 p-2 text-left text-[12px] text-gray-500 ">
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

        </div>
  )

}

function RouteComponent() {
  return <div className='p-8 flex flex-col gap-6'>
    <div>
      <p className='text-large font-bold'>Recurring Bills</p>
    </div>
    <div className='grid grid-cols-12 gap-4'>
      <div className='col-span-12 lg:col-span-4 flex flex-col gap-4'>
        <Card className=' bg-gray-900'>
          <CardHeader><Receipt className='text-white '/></CardHeader>
          <CardContent>
            <p className='text-small text-white' >
              Total Bills
            </p>
            <p className='text-large text-white font-bold'>$384.98</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='font-semibold'>Summary</CardHeader>
          <CardContent>
           <div className='flex flex-col gap-3'>
            <div className='flex justify-between border-b border-b-gray-200 pb-3'>
              <p className='text-small font-semibold text-gray-300'>Paid Bills</p>
              <p className='text-small font-bold'>4($190.00)</p>
            </div>
            <div className='flex justify-between border-b border-b-gray-200 pb-3'>
              <p className='text-small font-semibold text-gray-300'>Total Upcoming</p>
              <p className='text-small font-bold'>4($194.98)</p>
            </div>
            <div className='flex justify-between text-secondary-red'>
              <p className='text-small font-semibold '>Due Soon</p>
              <p className='text-small font-bold'>2($59.80)</p>
            </div>
           </div>
          </CardContent>
        </Card>
      </div>
      <div className='col-span-12 lg:col-span-8'>
        <HistoryTable/>
      </div>
    </div>

  </div>  
}
