'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod';
import {schema} from '../../schema/RegisterSchema'
import  {registertype} from '@/schema/RegisterSchema'
import axios from 'axios'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'

export default function Register() {

const router= useRouter()

  const form=useForm<registertype>({
    defaultValues:{
      name:"",
      email:"",
      password:"",
      rePassword:"",
      phone:"",
    },
    resolver:zodResolver(schema)

  })

const { handleSubmit}=form

function handleRegister(value:registertype){
  console.log(value)
  axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup',value)
  .then((res)=>{
    console.log(res)
    if(res.data.message=='success'){
      router.push('/login')

toast.success("you registered successfully",{
  position: "top-center" 
})

    }


  })
  .catch((err)=>{
toast.success(err.response.data.message
,{
  position: "top-center" 
})
  })


}

  return (
    <div>
      <h3 className=" text-center font-semibold  text-xl my-5">Register Now</h3>

      <form className=" w-1/2 mx-auto my-2" onSubmit={handleSubmit(handleRegister)}>
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Name:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="text"
                />
                {fieldState.invalid && fieldState.isTouched &&  (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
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
        <FieldGroup>
          <Controller
            name="rePassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> rePassword:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="password"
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
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Phone:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="tel"
                />
                {fieldState.invalid && fieldState.isTouched &&(
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <Button className='my-2 w-full bg-purple-600' type='submit'>Register</Button>
      </form>
    </div>
  );
}
