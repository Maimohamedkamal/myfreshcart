import { Product } from '@/types/producttypes'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import ButtonAddToCart from './Button/ButtonAddToCart'
import ButtonAddToWhish from './Button/ButtonAddToWhish'
import { getServerSession } from 'next-auth'
import { authoptions } from '@/auth'

export default async function DisplayAllProduct({data}:{data:Product[]}) {

     const session= await getServerSession(authoptions)
console.log(session)
  
    
  return (

    
  <div className=' container w-[80%] mx-auto my-3'>
<div className=' flex flex-wrap'>
    {data?.map((product:Product)=>{
        return<div className=' w-full sm:w-1/2 md:w-1/3 lg:w-1/5 mx-auto p-2 text-center ' key={product.id} >
<div className=' border border-purple-400 w-full rounded-md p-2 space-y-3' >
<Link href={`/products/${product.id}`}>
    <Image src={product.imageCover} height={200} width={200}   alt={product.title} loading="eager"  className=' mx-auto'/>
<p className='text-purple-600 my-1'>{product.category.name} </p>
<p><span className=' bg-purple-400 p-1 rounded-md text-black'>{product.brand.name}</span></p>
<p className=' line-clamp-1 my-1'>{product.title}</p>
</Link>
<div className=' flex items-center justify-between w-3/4 mx-auto '>
    <p>{product.price}EGP</p>
    <p><i className="fa-solid fa-star text-amber-300"></i> {product.ratingsAverage}</p>
</div>
{
    session &&<div >
<ButtonAddToCart id={product.id}/>
<ButtonAddToWhish id={product.id}/>
</div>
}

</div>

        </div>
    })}
</div>

    </div>





  )
}
