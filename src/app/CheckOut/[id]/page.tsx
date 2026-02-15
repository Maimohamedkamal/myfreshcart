'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from "sonner"
import { useParams , useRouter } from 'next/navigation'
import { CheckOutbyVisa } from '@/CheckOutHandle/CheckOutbyvisa'
import { checkOutSchema, checkOutType } from '@/schema/checkOut/checkOut'


export default function CheckOutForm() {

  
 const {id}= useParams <{ id: string }>()

const router= useRouter()

  const form=useForm <checkOutType>({
    defaultValues:{
      details:"",
      phone:"",
      city:""
    
    },
    resolver:zodResolver(checkOutSchema)

  })

const { handleSubmit}=form


async function handleCheckOut(value:checkOutType){
 
console.log(value)
const res=await CheckOutbyVisa(id,value)
console.log(res)

if(res.status=='success'){
  console.log(res.session.url)
  toast.success('you go to pay',{
    duration:2000,
    position:'top-center'
  })
router.push(res.session.url)

}
}


  return (
    <div>
      <h3 className=" text-center font-semibold  text-xl my-5">CheckOut Now</h3>

      <form className=" w-1/2 mx-auto my-2" onSubmit={handleSubmit(handleCheckOut)}>
       
        <FieldGroup>
          <Controller
            name="details"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> Details:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="text"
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
                {fieldState.invalid &&fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <FieldGroup>
          <Controller
            name="city"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel> City:</FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="off"
                  type="text"
                />
                {fieldState.invalid &&fieldState.isTouched && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      
        <Button className='my-2 w-full bg-purple-600' type='submit'>pay by Visa </Button>
      </form>
    </div>
  );
}
