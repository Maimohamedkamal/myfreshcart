
'use server'

import { GetMyToken } from "@/utilites/getMyToken"

export async function getUserCart(){

   const token= await GetMyToken()
   console.log('mmmmmmmmmmmmmmmm',token?.token)
   if(!token?.token) throw new Error('you should login first')

const response= await fetch('https://ecommerce.routemisr.com/api/v1/cart',
{
    method:'GET',
    headers:{token:token.token,'Content-Type':'application/json'}
}


)

const payload=await response.json()

return payload
}