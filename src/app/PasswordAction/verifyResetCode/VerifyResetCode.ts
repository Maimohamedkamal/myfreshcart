export async function ResetCode(value:string){
   const response= await fetch('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode',{
        method:'POST',
        body:JSON.stringify(value),
        headers:{'Content-Type':'application/json'}
    })
    const payload= await response.json()
    console.log(payload)
    return payload
}