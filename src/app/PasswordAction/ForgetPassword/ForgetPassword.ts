import { forgetpasswordtype } from "@/schema/forgetPassword/ForgetPassword"

export async function ForgetPassword(value:forgetpasswordtype){


 
 const response=await fetch('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords',{
    method:'POST',
    body:JSON.stringify(value),
    headers:{'Content-Type':'application/json'}
})

const payload=await response.json()
console.log(payload)
return payload

}