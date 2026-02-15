import { Branditem } from "@/schema/allBrands/allBrands"
import Image from "next/image"
import Link from "next/link"


export default async function Brand() {
   

 const response=await fetch('https://ecommerce.routemisr.com/api/v1/brands')
 const payload= await response.json()
 console.log(payload.data)



  return (
    <div className=" w-[80%] flex justify-center items-center flex-wrap mx-auto my-5">
      <h4 className=" text-center my-3 w-full text-xl font-semibold">All Brands</h4>
     {payload.data?.map((brand:Branditem)=>{
      return <>
    
      <div key={brand._id} 
        className="brandimg  bg-purple-400 p-3 border rounded-2xl flex justify-center items-center m-1 group ">
           <Link  href={`/brand/${brand._id}`}><Image height={200} width={200} src={brand.image} alt={brand.name} className=" hover:scale-120 hover:rounded-2xl transition-all duration-75" /> </Link> </div> 

  </>

     })}


    </div>
  )
}



