import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card'
import type { ChartConfig } from '@/components/ui/chart';
import { createFileRoute } from '@tanstack/react-router'
import { ArrowRightFromLine, Circle, EllipsisIcon } from 'lucide-react';
import { Progress } from "@/components/ui/progress"
import { Cell, Label, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

export const Route = createFileRoute('/_authenticated/budgets/')({
  component: RouteComponent,
})

type DataType ={
  name:string
  value:number
  fill:string
  spent:number
}

const data:DataType[] = [
  { name: "Entertainment", value: 150, fill:"#277C78", spent:15 },
  { name: "Bills", value: 750, fill: "#82C9D7", spent: 150 },
  { name: "Dining Out", value: 75, fill: "#F2CDAC", spent: 133 },
  { name: "Personal Care", value: 100, fill: "#626070", spent:40 },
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
          data.map((val)=> (
            <div className={`flex flex-row justify-between pl-4 items-center text-left border-b pb-2 border-gray-100`} >
              <p className='text-[10px] border-l-4 pl-2' style={{ borderLeftColor: val.fill }}>{val.name}</p>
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


const BudgetComponent=()=>{


  return (
    <div className='grid grid-cols-1  gap-4'>
      <div className='flex justify-between'>
        <p className='text-large'>Budgets</p>
        <Button variant={'default'}>+Add New Budget</Button>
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
        <div className='grid grid-cols-1 gap-4'>

          <Card>
            {/* <CardHeader> */}
              <CardContent>
                
                <div className='flex flex-col gap-4'>
                  <div className='flex justify-between items-center'>
                    <span className='flex items-center gap-2'>
                      <Circle color='none' className='fill-secondary-green' height={15} width={15}/>
                      Entertainment
                    </span>
                    <EllipsisIcon className='text-gray-300' size={15}/>
                  </div>

                  <p className='text-[12px] text-gray-500'>
                    Maximum of $750.00
                  </p>

                  <div className='w-full h-[30px] p-1 rounded-sm bg-beige-100'>
                    <div className={` h-full rounded-sm bg-secondary-green `} style={{width: `${50}%`}}>

                    </div>
                  </div>

                  {/* <Progress value={33} className='h-[24px] rounded-sm '/> */}

                  <div className='grid grid-cols-2'>
                    <div className='flex'>
                      <div className={`flex flex-col pl-3 border-l-4 text-left border-l-secondary-green `}></div>
                      <div className="grid grid-cols-1">
                          <p className='text-gray-300 text-small'>Spent</p>
                          <p className='text-black text-[12px]'>$150</p>
                      </div>
                    </div>

                    <div className='flex'>
                      <div className={`flex flex-col pl-3 border-l-4 text-left border-l-beige-100 `}></div>
                      <div className="grid grid-cols-1">
                          <p className='text-gray-300 text-small'>Remaining</p>
                          <p className='text-black text-[12px]'>$600</p>
                      </div>
                    </div>
                  </div>

                  <div className='bg-beige-100 rounded-2xl w-full p-4 flex flex-col gap-2'>
                    <div className="flex justify-between">
                      <p className='text-black text-[14px] font-bold'>Latest Spending</p>
                      <p className='text-gray-300 text-[14px]'>See All</p>
                    </div>
                    <div className='flex flex-col gap-2 '>
                      <div className='w-full flex justify-between items-center border-b border-b-gray-200 pb-1'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                      <div className='w-full flex justify-between items-center border-b border-b-gray-200 pb-1'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                      <div className='w-full flex justify-between items-center'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </CardContent>
            {/* </CardHeader> */}
          </Card>
          <Card>
            {/* <CardHeader> */}
              <CardContent>
                
                <div className='flex flex-col gap-4'>
                  <div className='flex justify-between items-center'>
                    <span className='flex items-center gap-2'>
                      <Circle color='none' className='fill-secondary-cyan' height={15} width={15}/>
                      Bills
                    </span>
                    <EllipsisIcon className='text-gray-300' size={15}/>
                  </div>

                  <p className='text-[12px] text-gray-500'>
                    Maximum of $750.00
                  </p>

                  <div className='w-full h-[30px] p-1 rounded-sm bg-beige-100'>
                    <div className={` h-full rounded-sm bg-secondary-cyan `} style={{width: `${50}%`}}>

                    </div>
                  </div>

                  <div className='grid grid-cols-2'>
                    <div className='flex'>
                      <div className={`flex flex-col pl-3 border-l-4 text-left border-l-secondary-cyan `}></div>
                      <div className="grid grid-cols-1">
                          <p className='text-gray-300 text-small'>Spent</p>
                          <p className='text-black text-[12px]'>$150</p>
                      </div>
                    </div>

                    <div className='flex'>
                      <div className={`flex flex-col pl-3 border-l-4 text-left border-l-beige-100 `}></div>
                      <div className="grid grid-cols-1">
                          <p className='text-gray-300 text-small'>Remaining</p>
                          <p className='text-black text-[12px]'>$600</p>
                      </div>
                    </div>
                  </div>

                  <div className='bg-beige-100 rounded-2xl w-full p-4 flex flex-col gap-2'>
                    <div className="flex justify-between">
                      <p className='text-black text-[14px] font-bold'>Latest Spending</p>
                      <p className='text-gray-300 text-[14px]'>See All</p>
                    </div>
                    <div className='flex flex-col gap-2 '>
                      <div className='w-full flex justify-between items-center border-b border-b-gray-200 pb-1'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                      <div className='w-full flex justify-between items-center border-b border-b-gray-200 pb-1'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                      <div className='w-full flex justify-between items-center'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </CardContent>
            {/* </CardHeader> */}
          </Card>
          <Card>
            {/* <CardHeader> */}
              <CardContent>
                
                <div className='flex flex-col gap-4'>
                  <div className='flex justify-between items-center'>
                    <span className='flex items-center gap-2'>
                      <Circle color='none' className='fill-secondary-yellow' height={15} width={15}/>
                      Dining Out
                    </span>
                    <EllipsisIcon className='text-gray-300' size={15}/>
                  </div>

                  <p className='text-[12px] text-gray-500'>
                    Maximum of $750.00
                  </p>

                  <div className='w-full h-[30px] p-1 rounded-sm bg-beige-100'>
                    <div className={` h-full rounded-sm bg-secondary-yellow `} style={{width: `${50}%`}}>

                    </div>
                  </div>

                  <div className='grid grid-cols-2'>
                    <div className='flex'>
                      <div className={`flex flex-col pl-3 border-l-4 text-left border-l-secondary-yellow `}></div>
                      <div className="grid grid-cols-1">
                          <p className='text-gray-300 text-small'>Spent</p>
                          <p className='text-black text-[12px]'>$150</p>
                      </div>
                    </div>

                    <div className='flex'>
                      <div className={`flex flex-col pl-3 border-l-4 text-left border-l-beige-100 `}></div>
                      <div className="grid grid-cols-1">
                          <p className='text-gray-300 text-small'>Remaining</p>
                          <p className='text-black text-[12px]'>$600</p>
                      </div>
                    </div>
                  </div>

                  <div className='bg-beige-100 rounded-2xl w-full p-4 flex flex-col gap-2'>
                    <div className="flex justify-between">
                      <p className='text-black text-[14px] font-bold'>Latest Spending</p>
                      <p className='text-gray-300 text-[14px]'>See All</p>
                    </div>
                    <div className='flex flex-col gap-2 '>
                      <div className='w-full flex justify-between items-center border-b border-b-gray-200 pb-1'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                      <div className='w-full flex justify-between items-center border-b border-b-gray-200 pb-1'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                      <div className='w-full flex justify-between items-center'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </CardContent>
            {/* </CardHeader> */}
          </Card>
          <Card>
            {/* <CardHeader> */}
              <CardContent>
                
                <div className='flex flex-col gap-4'>
                  <div className='flex justify-between items-center'>
                    <span className='flex items-center gap-2'>
                      <Circle color='none' className='fill-secondary-navy' height={15} width={15}/>
                      Personal Care
                    </span>
                    <EllipsisIcon className='text-gray-300' size={15}/>
                  </div>

                  <p className='text-[12px] text-gray-500'>
                    Maximum of $750.00
                  </p>

                  <div className='w-full h-[30px] p-1 rounded-sm bg-beige-100'>
                    <div className={` h-full rounded-sm bg-secondary-navy `} style={{width: `${50}%`}}>

                    </div>
                  </div>

                  <div className='grid grid-cols-2'>
                    <div className='flex'>
                      <div className={`flex flex-col pl-3 border-l-4 text-left border-l-secondary-navy `}></div>
                      <div className="grid grid-cols-1">
                          <p className='text-gray-300 text-small'>Spent</p>
                          <p className='text-black text-[12px]'>$150</p>
                      </div>
                    </div>

                    <div className='flex'>
                      <div className={`flex flex-col pl-3 border-l-4 text-left border-l-beige-100 `}></div>
                      <div className="grid grid-cols-1">
                          <p className='text-gray-300 text-small'>Remaining</p>
                          <p className='text-black text-[12px]'>$600</p>
                      </div>
                    </div>
                  </div>

                  <div className='bg-beige-100 rounded-2xl w-full p-4 flex flex-col gap-2'>
                    <div className="flex justify-between">
                      <p className='text-black text-[14px] font-bold'>Latest Spending</p>
                      <p className='text-gray-300 text-[14px]'>See All</p>
                    </div>
                    <div className='flex flex-col gap-2 '>
                      <div className='w-full flex justify-between items-center border-b border-b-gray-200 pb-1'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                      <div className='w-full flex justify-between items-center border-b border-b-gray-200 pb-1'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                      <div className='w-full flex justify-between items-center'>
                        <div>
                          <img src="" alt="" />
                          <p className='text-black text-[12px] font-semibold'>Spark Electric Solutions</p>
                        </div>
                        <div className='items-end'>
                          <p className='text-black text-[12px] font-semibold'>-$100.00</p>
                          <p className='text-gray-300 text-small'>2 Aug 2024</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </CardContent>
            {/* </CardHeader> */}
          </Card>

        </div>
      </div>
    </div>
  )
}

function RouteComponent() {
  return <div className='p-8'>
  
    <BudgetComponent/>
  
  </div>


}
