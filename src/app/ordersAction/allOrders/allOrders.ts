
export  async function AllOrders(){

 
 const response=await  fetch('https://ecommerce.routemisr.com/api/v1/orders/',{
  method:'GET',
    headers:{'Content-Type':'application/json'}
  }
    )
    const payload=await response.json()
    console.log(payload)
    return payload
  }









