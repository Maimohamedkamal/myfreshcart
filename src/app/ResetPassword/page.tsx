'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'

import { ResetPassword } from '../PasswordAction/ResetPassword/ResetPassword'
import { resetPasswordSchema, resetPasswordType } from '@/schema/ResetPassword/ResetPassword'
import { zodResolver } from '@hookform/resolvers/zod'

export default  function ResetUserPassword() {
  const form=useForm({
    defaultValues:{
      email:"",
      newPassword:""
     
    },
    
resolver:zodResolver(resetPasswordSchema)
  })

const { handleSubmit}=form



async function  handleResetPassword(value:resetPasswordType){

console.log(value)
 const res= await ResetPassword(value)
 console.log(res)

 
}






  return (
    <div>
      <h3 className=" text-center font-semibold  text-xl my-5">Reset Password</h3>
      <form onSubmit={handleSubmit(handleResetPassword)} className=" w-1/2 mx-auto my-2" >
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>Email:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="on"
                  type="email"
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
            name="newPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>NewPassword:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="on"
                  type="password"
                />
                {fieldState.invalid && fieldState.isTouched &&  (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      
     
           

       
        <Button  className='my-2 w-full bg-purple-600' type='submit'>Submit</Button>
      </form>
    </div>
  );

}
