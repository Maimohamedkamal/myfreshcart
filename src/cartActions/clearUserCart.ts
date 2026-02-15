
'use server'
import { GetMyToken } from "@/utilites/getMyToken";

export async function clearUserCart(){
 const token= await   GetMyToken()
 if(!token?.token) throw new Error (' you should login first')
  const respons= await  fetch('https://ecommerce.routemisr.com/api/v1/cart',{
method:'DELETE',
headers:{token:token.token,'Content-Type':'application/json'}

})



const payload=await respons.json()
return payload
}