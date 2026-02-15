import { resetPasswordType } from "@/schema/ResetPassword/ResetPassword"

export async function ResetPassword(value:resetPasswordType){

const response= await fetch('https://ecommerce.routemisr.com/api/v1/auth/resetPassword',{
    method:'PUT',
    body:JSON.stringify(value),
    headers:{'Content-Type':'application/json'}
})

const payload=await response.json()
console.log(payload)
return payload
}