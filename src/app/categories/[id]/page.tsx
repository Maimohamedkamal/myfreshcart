import DisplayAllProduct from '@/app/_Componentes/DisplayAllProduct'
import Image from 'next/image'

export  default async function CategoreuDetailes({params}:{params:Promise<{id:string}>}) {
const {id}=await params
console.log(id)

const reponse= await fetch(`https://ecommerce.routemisr.com/api/v1/products?category=${id}`,{
    method:'GET',
    headers:{'Content-Type':'application/json'}
})
const payload=await  reponse.json()
console.log(payload.data)

const categoresreponse= await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`,{
    method:'GET',
    headers:{'Content-Type':'application/json'}
})
const categorespayload=await  categoresreponse.json()
console.log(categorespayload)



  return (
    <div>
       <div className="h-1/3 flex justify-center p-2">
      
      <div className="bg-white h-1/3  rounded-3xl shadow-2xl p-4 max-w-lg w-full text-center hover:shadow-3xl transition duration-300">

        <Image
          src={categorespayload.data.image}
          alt={categorespayload.data.name}
          width={220}
          height={220}
          className="mx-auto object-cover rounded-2xl mb-1"
        />

        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          {categorespayload.data.name}
        </h1>

        <p className="text-gray-500 mb-1">
          @{categorespayload.data.slug}
        </p>

        <div className="bg-gray-50 rounded-xl p-2 text-sm text-gray-600 space-y-1">
          <p>
            Created:{" "}
            {new Date(categorespayload.data.createdAt).toLocaleDateString()}
          </p>
          <p>
            Updated:{" "}
            {new Date(categorespayload.data.updatedAt).toLocaleDateString()}
          </p>
        </div>

      </div>
    </div>
        {payload.data.length==0?<div className='text-center text-xl my-5 font-semibold'>Not Found Product Match This Categorey</div>: 
        <div><h3 className=' text-center my-5 font-semibold text-xl'>All Product Match This Categorey</h3> <DisplayAllProduct data={payload.data} /></div> 
}
    </div>
  )
}
