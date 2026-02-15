'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'


import { toast } from "sonner"
import {  useRouter } from 'next/navigation'
import { ResetCode } from '../PasswordAction/verifyResetCode/VerifyResetCode'


export default function ResetCodeForm() {
const router= useRouter()

  const form=useForm({
    defaultValues:{
      resetCode:"",
    
    },

  })


const { handleSubmit}=form

type ResetCodeFormValues = {
  resetCode: string
}
async function handleResetCode(value:ResetCodeFormValues){
 console.log(value)

const res=await  ResetCode(value.resetCode)
console.log(res)
if(res.status=='Success'){
  router.push('/ResetPassword')
  toast.success('go to reset your password',{
    duration:2000,
    position:'top-center'
  })
}
else if(res.statusMsg=='fail'){
  toast.error(res.message,{
    duration:2000,
    position:'top-center'
  })
}
else if(res.statusMsg=='error'){
  toast.error(res.message,{
    duration:2000,
    position:'top-center'
  })
}

}


  return (
    <div>
      <h3 className=" text-center font-semibold  text-xl my-5">Reset Password Now</h3>

      <form className=" w-1/2 mx-auto my-2" onSubmit={handleSubmit(handleResetCode)}>
       
       
        <FieldGroup>
          <Controller
            name="resetCode"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> ResetCode:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="number"
                />
                {fieldState.invalid &&fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      
        <Button className='my-2 w-full bg-purple-600' type='submit'>Reset</Button>
        {/* <Link href='/ForgetPassword'> resetCode  </Link> */}
      </form>
    </div>
  );
}
