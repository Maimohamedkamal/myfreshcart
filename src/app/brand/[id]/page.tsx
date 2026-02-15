import DisplayAllProduct from '@/app/_Componentes/DisplayAllProduct'
import Image from 'next/image'



export default async function BrandDetailes({ params }: { params: Promise<{ id: string }> }) {
const {id}= await params
console.log(id)
const response= await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${id}`,{
    method:'GET',
    headers:{'Content-Type':'application/json'}
})
const payload=await response.json()
console.log(payload)




const bransrespones= await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`,{
    method:'GET',
    headers:{'Content-Type':'application/json'}
})
const branddetailes=await bransrespones.json()
console.log(branddetailes)



  return (
        <div>
    <div>
     <div className="h-1/3  flex items-center justify-center p-6">
      
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center hover:scale-105 transition duration-300">

        <Image
          src={branddetailes.data.image}
          alt={branddetailes.data.name}
          width={180}
          height={180}
          className="mx-auto object-contain mb-1"
        />

        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          {branddetailes.data.name}
        </h1>

        <p className="text-gray-500 mb-1">
          @{branddetailes.data.slug}
        </p>

        <div >
          <p>
            Created:{" "}
            {new Date(branddetailes.data.createdAt).toLocaleDateString()}
          </p>
          <p>
            Updated:{" "}
            {new Date(branddetailes.data.updatedAt).toLocaleDateString()}
          </p>
        </div>

      </div>
    </div>






</div>
    {payload.data?.length==0?<div className='text-center text-xl my-3 font-semibold'>Not Found Product Match This Brand</div>:
      <div className=' '>


        <h3 className=' text-center my-3 font-semibold text-xl'>All Product Match This Brand</h3>
    <DisplayAllProduct data={payload.data}/>

    </div>
    }
    
    </div>
  
  )
}
