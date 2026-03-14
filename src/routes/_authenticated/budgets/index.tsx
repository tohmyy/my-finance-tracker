import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
import type { ChartConfig } from '@/components/ui/chart';
import { createFileRoute } from '@tanstack/react-router'
import { ArrowRightFromLine, Circle, EllipsisIcon, FireExtinguisher } from 'lucide-react';
import { Progress } from "@/components/ui/progress"
import { Cell, Label, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';


import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';

export const Route = createFileRoute('/_authenticated/budgets/')({
  component: RouteComponent,
})

type Transaction = {
  name: string
  amount: number
  date: string
}

type ThemeType = {
    name: string
    fill: string
    label:string
}

type DataType = {
  name: string
  value: number
  theme: ThemeType
  spent: number
  transactions: Transaction[]
}

type NewBudgetFormState = {
  category: string
  maximumSpend: string
  theme: string
}

const data: DataType[] = [
  {
    name: "Entertainment",
    value: 750,
    theme: {name:"green", label:"Green", fill:"#277C78"},

    spent: 150,
    transactions: [
      { name: "Netflix", amount: 25, date: "2 Aug 2024" },
      { name: "Cinema Tickets", amount: 60, date: "4 Aug 2024" },
      { name: "Spotify", amount: 15, date: "7 Aug 2024" },
    ],
  },
  {
    name: "Bills",
    value: 750,
    theme: {name:"cyan", label:"Cyan", fill:"#82C9D7"},
    spent: 200,
    transactions: [
      { name: "Electric Company", amount: 120, date: "1 Aug 2024" },
      { name: "Water Utility", amount: 40, date: "5 Aug 2024" },
      { name: "Internet Provider", amount: 40, date: "9 Aug 2024" },
    ],
  },
  {
    name: "Dining Out",
    value: 75,
    theme: {name:"yellow", label:"Yellow", fill:"#F2CDAC"},
    spent: 40,
    transactions: [
      { name: "Burger Place", amount: 15, date: "3 Aug 2024" },
      { name: "Coffee Shop", amount: 10, date: "6 Aug 2024" },
      { name: "Pizza Spot", amount: 15, date: "8 Aug 2024" },
    ],
  },
  {
    name: "Personal Care",
    value: 100,
    theme: {name:"gray", label:"Gray", fill:"#626070"},
    spent: 40,
    transactions: [
      { name: "Haircut", amount: 20, date: "2 Aug 2024" },
      { name: "Skincare Products", amount: 10, date: "4 Aug 2024" },
      { name: "Pharmacy", amount: 10, date: "7 Aug 2024" },
    ],
  },
]

const COLORS = ["#277C78", "#82C9D7", "#F2CDAC", "#626070"];

const chartConfig = {
  entertainment: {
    label: "Entertainment",
    color: "#277C78"
  },
  bills: {
    label: "Bills",
    color: "#82C9D7",
  },
  diningout: {
    label: "Dining Out",
    color: "#F2CDAC",
  },
  personalcare: {
    label: "Personal Care",
    color: "#F2CDAC",
  }
} satisfies ChartConfig

export default function StatusPieChart() {
  return (
    // <Card className="w-full bg-transparent border-none shadow-none">
    //   {/* <CardHeader>
    //     <CardTitle className="text-lg">Transaction Status</CardTitle>
    //   </CardHeader> */}
    //   <CardContent className="h-full flex">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 items-center">


      <div className='h-60 w-60 justify-self-center'>

        <ResponsiveContainer width="100%" height="100%" className={'flex flex-row'}>
          {/* <ChartContainer className="flex aspect-square w-100 h-100" config={chartConfig}> */}

            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                // paddingAngle={4}
                dataKey="value"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}

                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          dominantBaseline="middle"
                          textAnchor="middle"
                          x={viewBox.cx}
                          y={viewBox.cy}
                        >
                          <tspan
                            className="fill-foreground text-2xl font-bold"
                            x={viewBox.cx}
                            y={viewBox.cy}
                          >
                            $338
                          </tspan>
                          <tspan
                            className="fill-muted-foreground text-[10px]"
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 22}
                          >
                            of $975 limit
                          </tspan>
                        </text>
                      )
                    }
                  }}
                />
              </Pie>
              <Tooltip />
              {/* <ChartLegend 
                className='-translate-y-2 flex-col gap-2 *:basis-1/4 *:justify-center'
                content={props=>(<ChartLegendContent nameKey="browser" payload={props.payload} verticalAlign={props.verticalAlign}/>)}/> */}
              {/* <Legend layout='vertical' verticalAlign="middle" align='right' className='flex flex-col' height={36} /> */}
            </PieChart>
            
          {/* </ChartContainer> */}
        </ResponsiveContainer>

      </div>
      <div className=' gap-2 grid grid-cols-1 justify-self-center-safe w-full'>
        <p className='pl-4 font-bold text-black text-medium'> Spending Summary</p>
        {
          data.map((val, index)=> (
            <div className={`flex flex-row justify-between pl-4 items-center text-left border-b pb-2 border-gray-100`} key={index} >
              <p className='text-[10px] border-l-4 pl-2' style={{ borderLeftColor: val.theme.fill }}>{val.name}</p>
              <p className='text-sm font-bold text-black gap-2 flex items-center justify-center'>
                <span>${val.spent}</span>
                <span className='text-gray-500 text-[10px] font-medium inline-flex items-center'>of ${val.value}</span>
              </p>

            </div>
          ))
        }
      </div>
    </div>

    //   </CardContent>
    // </Card>
  );
}


export function EntertainmentComponent(){
  return (
    <div>
      {/* Bar Chart / Progress Bar*/}
      <div>

      </div>

      <div className=''>
        <div>
          <p>Latest Spending</p>
          <p>See All <ArrowRightFromLine/> </p>
        </div>
        <div>
          <span><img src="/images/person/Person 1.jpg" alt="Person1" /></span>
        </div>
      </div>

    </div>
  )
}




export function NewBudgetModal(
  openNewBudget: boolean,
  setOpenNewBudget: (open: boolean) => void,
  newBudgetForm: NewBudgetFormState,
  onNewBudgetFormChange: (field: keyof NewBudgetFormState, value: string) => void,
) {
  const themeOptions = Array.from(new Map(data.map((item) => [item.theme.name, item.theme])).values())
  const selectedTheme =
    themeOptions.find((theme) => theme.name === newBudgetForm.theme) ?? themeOptions[0]

  return (
    <Dialog open={openNewBudget} onOpenChange={setOpenNewBudget}>
      <form>
        {/* <DialogTrigger asChild>
          <Button variant="outline">Add New Budget</Button>
        </DialogTrigger> */}
        <DialogContent className="sm:max-w-sm max-w-[50vw]">
          <DialogHeader>
            <DialogTitle>
                Add New Budget              
              </DialogTitle>
            <DialogDescription className='text-[12px]'>
              Choose a category to set a spending budget. These categories can help you monitor spending.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
        <Field orientation={'vertical'} className=' gap-2 w-full'>
          <p className='text-[12px] text-gray-500 font-bold whitespace-nowrap'>Budget Category</p>
        
          <Select
            value={newBudgetForm.category}
            onValueChange={(value) => onNewBudgetFormChange('category', value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent position='popper' align='end' side='bottom' sideOffset={4}>
              <SelectGroup>
                {data.map((item, index) => (
                  <SelectItem value={item.name} key={`${item.name}-${index}`}>
                    {item.name}
                  </SelectItem>
                ))}

              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      
        <Field orientation={'vertical'} className=' gap-2 w-full'>
          <p className='text-[12px] text-gray-500 font-bold whitespace-nowrap'>Maximum Spend</p>
          <div className="relative">
            <span className="text-medium absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-light">$</span>
            <Input
              className="pl-7"
              placeholder="e.g. 2000"
              value={newBudgetForm.maximumSpend}
              onChange={(event) => onNewBudgetFormChange('maximumSpend', event.target.value)}
            />
          </div>
        </Field>
        <Field orientation={'vertical'} className=' gap-2 w-full'>
          <p className='text-[12px] text-gray-500 font-bold whitespace-nowrap'>Theme</p>
         <div className="relative">
            <span className="text-medium absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-light">
              <Circle
                color="none"
                className="fill-current"
                style={{ color: selectedTheme?.fill ?? '#277C78' }}
                height={15}
                width={15}
              />
            </span>
         
          <Select
            value={newBudgetForm.theme}
            onValueChange={(value) => onNewBudgetFormChange('theme', value)}
          >
            <SelectTrigger className="w-full pl-7">
              <SelectValue placeholder="Select theme" />
            </SelectTrigger>
            <SelectContent position='popper' align='end' side='bottom' sideOffset={4} className='p-0 w-full'>
              <SelectGroup>
                {themeOptions.map((theme) => (
                  <SelectItem value={theme.name} key={theme.name}>
                    {theme.label}
                  </SelectItem>
                ))}

              </SelectGroup>
            </SelectContent>
          </Select>
          </div>
        </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              {/* <Button variant="outline">Cancel</Button> */}
              <Button type="submit" className='w-full'>Add Budget</Button>
            </DialogClose>
            
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export function EditBudgetModal(openEditBudget, setOpenEditBudget, index) {

  // const {category, max_spend, theme} = prop
  // const [openEditBudget, setOpenEditBudget] = useState(true)

  return (
    <Dialog open={openEditBudget} onOpenChange={setOpenEditBudget}>
      <form>
        {/* <DialogTrigger asChild>
          <Button variant="outline">Add New Budget</Button>
        </DialogTrigger> */}
        <DialogContent className="sm:max-w-sm max-w-[50vw]">
          <DialogHeader>
            <DialogTitle>
                Add New Budget              
              </DialogTitle>
            <DialogDescription className='text-[12px]'>
              Choose a category to set a spending budget. These categories can help you monitor spending.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
        <Field orientation={'vertical'} className=' gap-2 w-full'>
          <p className='text-[12px] text-gray-500 font-bold whitespace-nowrap'>Budget Category</p>
        
          <Select defaultValue={index!==null?data[index].name :''}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position='popper' align='end' side='bottom' sideOffset={4} >
              <SelectGroup>
                {
                data.map((item, index) => {
                  return(
                    <SelectItem value={item.name} key={index}>{item.name}</SelectItem>
                  )
                })
              }
                <SelectItem value='entertainment'>Entertainment</SelectItem>
                {/* <SelectItem value='amount'>Amount</SelectItem> */}
                {/* <SelectItem value='category'>Category</SelectItem> */}


              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      
        <Field orientation={'vertical'} className=' gap-2 w-full'>
          <p className='text-[12px] text-gray-500 font-bold whitespace-nowrap'>Maximum Spend</p>
          <div className="relative">
            <span className="text-medium absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-light">$</span>
            <Input className="pl-7" placeholder="e.g. 2000" defaultValue={index!==null?data[index].value :''}/>
          </div>
        </Field>
        <Field orientation={'vertical'} className=' gap-2 w-full'>
          <p className='text-[12px] text-gray-500 font-bold whitespace-nowrap'>Theme</p>
         <div className="relative">
            <span className="text-medium absolute left-3 top-1/2 -translate-y-1/2  font-light">
              <Circle
                color="none"
                className="fill-current"
                style={{ color: index!==null?data[index].theme.fill :'' }}
                height={15}
                width={15}
                />
            </span>
         
          <Select defaultValue={index!==null ? data[index].theme.name :''}>
            <SelectTrigger className="w-full pl-8" >
              <SelectValue />
            </SelectTrigger>
            <SelectContent position='popper' align='end' side='bottom' sideOffset={4} className='p-0 w-full'>
              <SelectGroup>{
                data.map((item, index) => {
                  return(
                    <SelectItem value={item.theme.name} key={index}>{item.theme.label}</SelectItem>
                  )
                })
              }
                {/* <SelectItem value='amount'>Amount</SelectItem> */}
                {/* <SelectItem value='category'>Category</SelectItem> */}


              </SelectGroup>
            </SelectContent>
          </Select>
          </div>
        </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              {/* <Button variant="outline">Cancel</Button> */}
              <Button type="submit" className='w-full'>Add Budget</Button>
            </DialogClose>
            
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}


function DeleteBudgetModal(openDeleteBudget, setOpenDeleteBudget, id){

  return(
        <Dialog open={openDeleteBudget} onOpenChange={setOpenDeleteBudget}>
      <form>
        {/* <DialogTrigger asChild>
          <Button variant="outline">Add New Budget</Button>
        </DialogTrigger> */}
        <DialogContent className="sm:max-w-sm max-w-[50vw]">
          <DialogHeader>
            <DialogTitle>
                Delete '{data[id]?.name}'?              
              </DialogTitle>
            <DialogDescription className='text-[12px]'>
              Are you sure you want to delete this budget? This action cannot be reversed, and all the data inside it will be removed forever.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className='grid grid-cols-1'>
            <DialogClose asChild>
              <Button type="button" variant="destructive" className="w-full">
                Yes, Confirm Deletion
              </Button>
            </DialogClose>
          
            <DialogClose asChild>
              <Button type="button" variant={'ghost'} className="w-full">
                No, Go Back
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

const BudgetComponent=()=>{

    const [openNewBudget, setOpenNewBudget] = useState(false)

    const [newBudgetForm, setNewBudgetForm] = useState<NewBudgetFormState>({
      category: data[0]?.name ?? '',
      maximumSpend: '',
      theme: data[0]?.theme.name ?? '',
    })

    const [openEditBudget, setOpenEditBudget] = useState(false)
    const [editIndex, setEditIndex] = useState(null)

    const [openDeleteBudget, setOpenDeleteBudget] = useState(false)
    const [deleteIndex, setDeleteIndex] = useState(null)

    function openEditBudgetFunction(index, boole){
      setEditIndex(index)
      setOpenEditBudget(boole)
    }

    function openDeleteBudgetFunction(index, boole){
      setDeleteIndex(index)
      setOpenDeleteBudget(boole)
    }



    function handleNewBudgetFormChange(field: keyof NewBudgetFormState, value: string) {
      setNewBudgetForm((prev) => ({ ...prev, [field]: value }))
    }

  return (<>
  {NewBudgetModal(openNewBudget, setOpenNewBudget, newBudgetForm, handleNewBudgetFormChange)}
  {EditBudgetModal(openEditBudget, setOpenEditBudget, editIndex)}
  {DeleteBudgetModal(openDeleteBudget, setOpenDeleteBudget, deleteIndex)}
    <div className='grid grid-cols-1 gap-4'>
      <div className='flex justify-between '>
        <p className='text-large'>Budgets</p>
        <Button variant={'default'} onClick={()=>setOpenNewBudget(true)}>+ Add New Budget</Button>
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        {/* Spending Summary */}
        <Card className='h-fit'>
          <CardDescription>
            <CardContent>
              <StatusPieChart/>
            </CardContent>
          </CardDescription>
        </Card>
        <div className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-1 gap-4 ">

          {data.map((item, index) => {
              const remaining = Math.max(item.value - item.spent, 0)
              const percent = Math.min((item.spent / item.value) * 100, 100)

              return (
                <Card key={index}>
                  <CardContent>
                    <div className="flex flex-col gap-4">

                      <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2">
                          <Circle
                            color="none"
                            className="fill-current"
                            style={{ color: item.theme.fill }}
                            height={15}
                            width={15}
                          />
                          {item.name}
                        </span>

                        
                          <Popover>
                            <PopoverTrigger asChild>
                              <EllipsisIcon className="text-gray-300 cursor-pointer hover:text-secondary-navy" size={15} />
                              {/* <FilterIcon fill='#000' className='block lg:hidden' /> */}
                            </PopoverTrigger>
                            <PopoverContent align='end' className='w-full select-text pointer-events-auto p-0'>
                              <div className='flex flex-col divide-y divide-gray-100'>
                                <div className=" text-small w-full text-left p-3 hover:bg-muted transition-colors cursor-pointer" onClick={()=>{openEditBudgetFunction(index, true)}}>
                                  Edit Budget
                                </div> 
                                <div className="text-small text-secondary-red w-full text-left p-3 hover:bg-muted transition-colors cursor-pointer" onClick={()=>{openDeleteBudgetFunction(index, true)}}>
                                  Delete Budget
                                </div>
                              </div>
                            </PopoverContent>
                            {/* <PopoverContent>
                              Delete Budget
                            </PopoverContent> */}
                          </Popover>
                      </div>

                      <p className="text-[12px] text-gray-500">
                        Maximum of ${item.value.toFixed(2)}
                      </p>

                      <div className="w-full h-[30px] p-1 rounded-sm bg-beige-100">
                        <div
                          className="h-full rounded-sm"
                          style={{
                            width: `${percent}%`,
                            backgroundColor: item.theme.fill
                          }}
                        />
                      </div>

                      <div className="grid grid-cols-2">
                        <div className="flex">
                          <div
                            className="flex flex-col pl-3 border-l-4"
                            style={{ borderColor: item.theme.fill }}
                          />
                          <div className="grid grid-cols-1">
                            <p className="text-gray-300 text-small">Spent</p>
                            <p className="text-black text-[12px]">${item.spent}</p>
                          </div>
                        </div>

                        <div className="flex">
                          <div className="flex flex-col pl-3 border-l-4 border-l-beige-100"/>
                          <div className="grid grid-cols-1">
                            <p className="text-gray-300 text-small">Remaining</p>
                            <p className="text-black text-[12px]">${remaining}</p>
                          </div>
                        </div>
                      </div>

                      {/* Latest Spending Section */}
                      <div className="bg-beige-100 rounded-2xl w-full p-4 flex flex-col gap-2">
                        <div className="flex justify-between">
                          <p className="text-black text-[14px] font-bold">Latest Spending</p>
                          <p className="text-gray-300 text-[14px]">See All</p>
                        </div>

                        <div className="flex flex-col gap-2">
                          {item.transactions.map((tx, i) => (
                            <div
                              key={i}
                              className={`w-full flex justify-between items-center ${
                                i !== item.transactions.length - 1
                                  ? "border-b border-b-gray-200 pb-1"
                                  : ""
                              }`}
                            >
                              <div>
                                <p className="text-black text-[12px] font-semibold">
                                  {tx.name}
                                </p>
                              </div>

                              <div className="items-end text-right">
                                <p className="text-black text-[12px] font-semibold">
                                  -${tx.amount.toFixed(2)}
                                </p>
                                <p className="text-gray-300 text-small">{tx.date}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              )
            })}
        </div>

      </div>
    </div>
    </>
  )
}

function RouteComponent() {
  return <div className='p-8'>
  
    <BudgetComponent/>
  
  </div>


}
