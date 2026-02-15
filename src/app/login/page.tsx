'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod';
import {schema} from '../../schema/Loginschema'
import  {logintype} from '@/schema/Loginschema'
import { toast } from "sonner"
import {signIn} from 'next-auth/react'
import Link from 'next/link'


export default function Login() {

  const form=useForm<logintype>({
    defaultValues:{
      email:"",
      password:"",
    
    },
    resolver:zodResolver(schema)

  })

const { handleSubmit,register}=form

console.log(register('email'))

async function handleLogin(value:logintype){
 
const res= await signIn('credentials',{
  email:value.email,
  password:value.password,
  redirect:false,
  callbackUrl:'/'
})
console.log( res)
    
if(res?.ok){
  console.log( res)

  toast.success(' you logedin success',{
    duration:3000,
    position:'top-center'
  })
  window.location.href='/'


}
else{
  toast.error( res?.error,{
     duration:3000,
    position:'top-center'
  })

}


}


  return (
    <div>
      <h3 className=" text-center font-semibold  text-xl my-5">Login Now</h3>

      <form className=" w-1/2 mx-auto my-2" onSubmit={handleSubmit(handleLogin)}>
       
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Email:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="email"
                  id='email'
                />
                {fieldState.invalid && fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <FieldGroup>
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Password:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="password"
                />
                {fieldState.invalid &&fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      
        <Button className='my-2 w-full bg-purple-600' type='submit'>Login</Button>
        <Link href='/ForgetPassword'>  ForgetPassword  </Link>
      </form>
    </div>
  );
}
