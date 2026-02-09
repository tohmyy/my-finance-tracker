import { Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage, } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { createFileRoute, Link } from '@tanstack/react-router'
import {zodResolver} from "@hookform/resolvers/zod"
import { useForm, type UseFormWatch } from 'react-hook-form'
import {z} from "zod"
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/auth/sign-up/')({
  component: RouteComponent,
})

const formSchema = z.object({
  name: z.string().min(2).max(50),
    email: z.string().min(2).max(50),
    password: z.string().min(2).max(50)
})

export function SignUpForm(){
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues:{
          name:"",
            email:"",
            password:""
        }
    })
    function onSubmit(values:z.infer<typeof formSchema>){
        console.log(values)
    }
    return (
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4 w-full h-fit'>
                    <FormField control={form.control} name='name' render={({field})=>(
                        <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                                <Input id='name' type='name' placeholder='Name' {...field} className=' w-full'/>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}/>
                    <FormField control={form.control} name='email' render={({field})=>(
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input id='email' type='email' placeholder='Email Address' {...field} className=' w-full'/>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}/>
                    <FormField control={form.control} name='password' render={({field})=>(
                        <FormItem>
                            <FormLabel>Create Password</FormLabel>
                            <FormControl>
                                <Input id='password' type='password' placeholder='Password' {...field} className=' w-full'/>
                            </FormControl>
                            <FormMessage/>
                        </FormItem>
                    )}/>
                    <Button type="submit" className='w-full'>Create Account</Button>
                </form>

            </Form>
    )
}

function RouteComponent() {
  return <div className='flex h-screen bg-beige-100'>
    
            <div className='p-6 rounded-2xl flex-col items-center hidden lg:flex '>
                <img src="/images/login-illustration-caption.png" alt="Login image" className='h-full'/> 
            </div>
            <div className='w-full fixed top-0 h-17.5 flex justify-center items-center bg-gray-900 rounded-b-2xl lg:hidden'>
                <img src="/images/finance-Logo.png" alt="Finance Logo" className='h-fit'/>
            </div>
            <div className='flex flex-1 justify-center items-center m-6' >

                <div className="bg-white w-full max-w-100 h-full max-h-fit p-6">
                    <div className="font-bold text-[32px] mb-6 line">
                        <p>Sign Up</p>
                    </div>
                    <div className="flex flex-1 flex-col w-full h-fit">
                        
                        <SignUpForm/>

                        <div className="flex h-full justify-center items-center">
                            <p className='text-xs text-center'>Already have an account? <Link to='/auth/login' className='font-black underline cursor-pointer'>Log In</Link></p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
}
