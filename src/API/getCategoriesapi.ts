export async function getCategories(){
    const res=await fetch('https://ecommerce.routemisr.com/api/v1/categories',{
        method:'GET',
        headers:{'Content-Type':'application/json'}
    })
    const {data}=await res.json()
    console.log (data)
    return data
}
