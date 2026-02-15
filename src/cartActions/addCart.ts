
'use server'

import { GetMyToken } from "@/utilites/getMyToken"

export async function addTOCart(id:string){

const  token= await GetMyToken()
if(!token?.token) throw new Error ('you should login first')

const response= await fetch('https://ecommerce.routemisr.com/api/v1/cart',{
    method:'POST',
    headers:{token:token.token,'Content-Type':'application/json'},
    body:JSON.stringify({productId:id})

})
const payload=await response.json()
return payload

}