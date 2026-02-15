'use server'

import { changepasswordtype } from "@/schema/changeschema"
import { GetMyToken } from "@/utilites/getMyToken"

export async function ChangePassword(value:changepasswordtype){
 const token= await GetMyToken()
if(!token?.token) throw new Error('you should login first')


 const response=await   fetch('https://ecommerce.routemisr.com/api/v1/users/changeMyPassword',{
        method:'PUT',
        headers:{token:token.token,'Content-Type':'application/json'},
        body:JSON.stringify(value)
    })

const payload=await response.json()
console.log(payload)
return payload


}