import { createFileRoute } from '@tanstack/react-router'
import logo from '../../logo.svg'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSignIcon, LucideArrowBigRight } from 'lucide-react'

import { Pie, PieChart, Tooltip, Sector, Label } from 'recharts';
// import { RechartsDevtools } from '@recharts/devtools';

import { Cell, Legend, ResponsiveContainer } from "recharts";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

export const Route = createFileRoute('/_authenticated/')({
  component: App,
})

"use client"



const data = [
  { name: "Entertainment", value: 50, fill:"#277C78" },
  { name: "Bills", value: 750, fill: "#82C9D7" },
  { name: "Dining Out", value: 75, fill: "#F2CDAC" },
  { name: "Personal Care", value: 100, fill: "#626070" },
];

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
        <div className="grid xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-2 items-center">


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
          <div className=' gap-4 grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-4 md:grid-cols-1 justify-self-center-safe'>
              {
                data.map((val)=> (
                  <div className={`flex flex-col pl-3 border-l-4 text-left`} style={{ borderLeftColor: val.fill }}>
                    <p className='text-[10px]'>{val.name}</p>
                    <p className='text-sm font-bold'>${val.value}</p>

                  </div>
                ))
              }

            </div>
            </div>

    //   </CardContent>
    // </Card>
  );
}





function App() {
  return (
    <div className="text-center flex-1 bg-beige-100 h-screen p-8 ">
      {/* <header className="min-h-screen flex flex-col items-center justify-center text-white text-[calc(10px+2vmin)]">
        <img
          src={logo}
          className="h-[40vmin] pointer-events-none animate-[spin_20s_linear_infinite]"
          alt="logo"
        />
        <p>
          Edit <code>src/routes/index.tsx</code> and save to reload.
        </p>
        <a
          className="text-[#61dafb] hover:underline"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <a
          className="text-[#61dafb] hover:underline"
          href="https://tanstack.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn TanStack
        </a>
      </header> */}

        <header>

          <div >
            <p className='text-large text-left font-bold'>Overview</p>
          </div>

{/* Balance Cards */}

          <div className='mt-6 bg-transparent'>
            <div className='w-full max-w-full grid grid-cols-1 sm:grid-cols-3 gap-4'>

              <div className='flex flex-col gap-2 p-4 w-full  bg-gray-900 text-white rounded-md'>
                <p className='text-small text-left'>Current Balance</p>
                <p className=' text-left scroll-m-20 text-large font-semibold tracking-tight'>$4,836.00</p>
              </div>
              <div className='flex flex-col gap-2 p-4 w-full  bg-white rounded-md'>
                <p className='text-small text-left'>Current Balance</p>
                <p className=' text-left scroll-m-20 text-large font-semibold tracking-tight'>$4,836.00</p>
              </div>
              <div className='flex flex-col gap-2 p-4 w-full  bg-white rounded-md'>
                <p className='text-small text-left'>Current Balance</p>
                <p className=' text-left scroll-m-20 text-large font-semibold tracking-tight'>$4,836.00</p>
              </div>
              
            </div>  
          </div>



          <div className='grid grid-cols-1 lg:grid-cols-2 w-full gap-4 mt-8'>

            <div className='flex w-full h-fit flex-col gap-4'>
              {/* Pots */}
              <div className='flex flex-col p-6 bg-white rounded-md'>
                <div className='flex w-full justify-between'>

                  <p className='text-left scroll-m-20 text-[14px] font-bold tracking-tight'>Pots</p>
                  <div className='flex items-center gap-1'>
                    <p className='text-small text-left'>See details</p>
                    <LucideArrowBigRight size={10}/>
                  </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 mt-4 gap-2'>
                  <div className="flex items-center bg-beige-100 px-5 pt-4 pb-3 rounded-md gap-4">
                    <img src='/images/money-jar.svg' alt='money jar' height={20} width={20}/>
                    <div className="flex flex-col">
                      <p className='text-small text-left'>Total Saved</p>
                      <p className='text-left scroll-m-20 text-large font-bold tracking-tight'>$850</p>
                    </div>
                  </div>
                  <div className='grid grid-cols-2 px-2 gap-2'>
                    {/* <div className='flex '> */}
                      <div className="relative flex flex-col p-1 pl-3 h-full">
                        <span className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-secondary-green" />
                        
                        <p className="text-small text-left">Savings</p>
                        <p className="text-left scroll-m-20 text-small font-bold tracking-tight">
                          $159
                        </p>
                      </div>

                      <div className="relative flex flex-col p-1 pl-3 h-full ">
                        <span className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-secondary-cyan" />
                        <p className='text-small text-left'>Gifts</p>
                        <p className='text-left scroll-m-20 text-small font-bold tracking-tight'>$159</p> 
                      </div>
                    {/* </div> */}
                    {/* <div className='flex'> */}
                      <div className='relative flex flex-col p-1 pl-3 h-full'>
                        <span className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-secondary-navy" />
                        <p className='text-small text-left'>Tickets</p>
                        <p className='text-left scroll-m-20 text-small font-bold tracking-tight'>$159</p> 
                      </div>
                      <div className='relative flex flex-col p-1 pl-3 h-full '>
                        <span className="absolute left-0 top-1 bottom-1 w-1 rounded-full bg-secondary-yellow" />
                        <p className='text-small text-left'>New Laptop</p>
                        <p className='text-left scroll-m-20 text-small font-bold tracking-tight'>$159</p> 
                      </div>
                    {/* </div> */}
                  </div>

                </div>

              </div>

              {/* Transactions */}
              <div className="flex flex-col p-6 bg-white rounded-md">
                <div className="flex justify-between mb-4">
                  <p className='text-[14px] font-bold text-left'>Transactions</p>
                  <div className="flex gap-1 items-center">
                    <p className='text-small text-left'>View All</p>
                    <LucideArrowBigRight size={10}/>
                  </div>
                </div>
                <div className="flex flex-col gap-6">
                  <div className='flex justify-between border-b border-gray-100 pb-2 '>
                    <div className="flex flex-1 items-center gap-2">
                      <img src="/images/profile-picture.png" alt="profile pic" height={'20px'} width={'30px'}/>
                      <p className='text-small text-left font-bold'>Emma Richardson</p>
                    </div>
                    <div className="flex flex-col">
                      <p className='text-small text-right font-bold'>+$75.50</p>
                      <p className='text-small text-right'>19 Aug 2024</p>
                    </div>
                  </div>

                  <div className='flex justify-between border-b border-gray-100 pb-2 '>
                    <div className="flex flex-1 items-center gap-2">
                      <img src="/images/profile-picture.png" alt="profile pic" height={'20px'} width={'30px'}/>
                      <p className='text-small text-left font-bold'>Savory Bites Bistro</p>
                    </div>
                    <div className="flex flex-col">
                      <p className='text-small text-right font-bold'>-$55.50</p>
                      <p className='text-small text-right'>19 Aug 2024</p>
                    </div>
                  </div>
                  
                  <div className='flex justify-between border-b border-gray-100 pb-2 '>
                    <div className="flex flex-1 items-center gap-2">
                      <img src="/images/profile-picture.png" alt="profile pic" height={'20px'} width={'30px'}/>
                      <p className='text-small text-left font-bold'>Daniel Carter</p>
                    </div>
                    <div className="flex flex-col">
                      <p className='text-small text-right font-bold'>-$42.30</p>
                      <p className='text-small text-right'>18 Aug 2024</p>
                    </div>
                  </div>

                  <div className='flex justify-between border-b border-gray-100 pb-2 '>
                    <div className="flex flex-1 items-center gap-2">
                      <img src="/images/profile-picture.png" alt="profile pic" height={'20px'} width={'30px'}/>
                      <p className='text-small text-left font-bold'>Sun Park</p>
                    </div>
                    <div className="flex flex-col">
                      <p className='text-small text-right font-bold'>+$120.00</p>
                      <p className='text-small text-right'>17 Aug 2024</p>
                    </div>
                  </div>

                  <div className='flex justify-between border-b border-gray-100 pb-2 '>
                    <div className="flex flex-1 items-center gap-2">
                      <img src="/images/profile-picture.png" alt="profile pic" height={'20px'} width={'30px'}/>
                      <p className='text-small text-left font-bold'>Urban Services Hub</p>
                    </div>
                    <div className="flex flex-col">
                      <p className='text-small text-right font-bold'>+$65.00</p>
                      <p className='text-small text-right'>17 Aug 2024</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          <div className='grid grid-rows-2 gap-4 '>

{/* Budgets */}
            <div className='flex flex-col w-full h-fit bg-white p-6 rounded-md'>
              <div className='flex w-full justify-between'>
                <p className='text-left scroll-m-20 text-medium font-bold tracking-tight'>Budgets</p>
                <div className='flex items-center gap-1'>
                  <p className='text-small text-left'>See details</p>
                  <LucideArrowBigRight size={10}/>
                </div>
              </div>
              <StatusPieChart/>
            
            
              </div>

{/* Recurring Bills */}
            <div className="grid grid-cols-1 h-fit bg-white p-6 rounded-md">
              <div className='flex w-full justify-between mb-4'>
                <p className='text-left scroll-m-20 text-medium font-bold tracking-tight'>Recurring Bills</p>
                <div className='flex items-center gap-1'>
                  <p className='text-small text-left'>See details</p>
                  <LucideArrowBigRight size={10}/>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2">
                <div className="flex justify-between bg-beige-100 p-4 rounded-md border-l-4 border-secondary-green text-small">
                  <p>Paid Bills</p>
                  <p className='font-bold'>$100.00</p>
                </div>
                <div className="flex justify-between bg-beige-100 p-4 rounded-md border-l-4 border-secondary-yellow text-small">
                  <p>Total Upcoming</p>
                  <p>$194.98</p>
                </div>
                <div className="flex justify-between bg-beige-100 p-4 rounded-md border-l-4 border-secondary-cyan text-small">
                  <p>Due Soon</p>
                  <p>$59.98</p>
                </div>
              </div>
            </div>

            </div>
          </div>

        </header>

    </div>
  )
}
