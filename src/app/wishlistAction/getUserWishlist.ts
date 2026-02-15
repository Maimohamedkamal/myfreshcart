
'use server'

import { GetMyToken } from "@/utilites/getMyToken"

export async function getUserWhishlist(){

   const token= await GetMyToken()
   if(!token?.token) throw new Error('you should login first')

const response= await fetch('https://ecommerce.routemisr.com/api/v1/wishlist',
{
    method:'GET',
    headers:{token:token.token,'Content-Type':'application/json'}
}


)

const payload=await response.json()

return payload
}