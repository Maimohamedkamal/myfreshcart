

'use server'

import { GetMyToken } from "@/utilites/getMyToken"

export async function updateCounInCart(id:string,count:string){
const token=await GetMyToken()
if(!token?.token) throw new Error('you should login first')

const response= await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
    method:'PUT',
    headers:{token:token.token,'Content-Type':'application/json'},
    body:JSON.stringify({count:count})
})

const payload=await response.json()
return payload

}