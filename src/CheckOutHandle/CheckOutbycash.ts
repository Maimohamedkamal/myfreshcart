'use server'
import { checkOutType } from "@/schema/checkOut/checkOut"
import { GetMyToken } from "@/utilites/getMyToken"

export async function CheckOutbyCash(cartid:string,value:checkOutType){

const token=await GetMyToken()

if(!token?.token) throw new Error('you should login first')
const response=await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartid}`,{

    method:'POST',
    headers:{token:token.token,'Content-Type':'application/json'},
    body:JSON.stringify({shippingAddress:value})
})

const payload= await response.json()
console.log(payload)
return payload
}