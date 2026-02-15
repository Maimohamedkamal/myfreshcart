'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod';


import { toast } from "sonner"
import { useRouter } from 'next/navigation'
import { forgetpaddwordschema, forgetpasswordtype } from '@/schema/forgetPassword/ForgetPassword'
import { ForgetPassword } from '../PasswordAction/ForgetPassword/ForgetPassword'

export default  function ForgetUserPassword() {
const router=useRouter()
  const form=useForm<forgetpasswordtype>({
    defaultValues:{
      email:"",
     
    },
    
    resolver:zodResolver(forgetpaddwordschema)

  })

const { handleSubmit}=form



async function  handleforgetPassword(value:forgetpasswordtype){

console.log(value)
 const res= await ForgetPassword(value)
 console.log(res)

if(res.statusMsg=="success"){
  toast.success(res.message,{
    duration:2000,
    position:'top-center'
  })

  router.push('/ResetVerifyCode')
}
else if(res.statusMsg=="error"){
  toast.error(res.message,{
    duration:2000,
    position:'top-center'
  })

}

}



  return (
    <div>
      <h3 className=" text-center font-semibold  text-xl my-5">Forget Password</h3>
      <form onSubmit={handleSubmit(handleforgetPassword)} className=" w-1/2 mx-auto my-2" >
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
      
     
           

       
        <Button  className='my-2 w-full bg-purple-600' type='submit'>Submit</Button>
      </form>
    </div>
  );
}
