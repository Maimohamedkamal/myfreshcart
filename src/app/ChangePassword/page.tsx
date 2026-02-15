'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod';
import {ChangePassword} from'@/ChangPasswordAction/ChangPasswordAction'
import { toast } from "sonner"
import { useRouter } from 'next/navigation'
import { changepasswordschema, changepasswordtype } from '@/schema/changeschema'



export default  function ChangeUserPassword() {
const router=useRouter()
  const form=useForm<changepasswordtype>({
    defaultValues:{
      currentPassword:"",
      password:"",
      rePassword:"",
    },
    resolver:zodResolver(changepasswordschema)

  })

const { handleSubmit}=form


async function handleChangePassword(value:changepasswordtype){
 const response= await ChangePassword(value)
 console.log(response)
 if(response.message=='fail'){
  toast.error(response.errors.msg,{
    duration:2000,
        position:'top-center'
  })
 }
  else if(response.message=='success'){
  toast.success('your password changed successfully',{
    duration:2000,
        position:'top-center'
  })
router.push('/login')
 }
  else if(response.statusMsg=='fail'){
  toast.error(response.message,{
    duration:2000,
        position:'top-center'
  })
 }


}

  return (
    <div>
      <h3 className=" text-center font-semibold  text-xl my-5">Change Password</h3>
      <form onSubmit={handleSubmit(handleChangePassword)} className=" w-1/2 mx-auto my-2" >
        <FieldGroup>
          <Controller
            name="currentPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>currentPassword:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="password"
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


       
        <Button className='my-2 w-full bg-purple-600' type='submit'>Change</Button>
      </form>
    </div>
  );
}
