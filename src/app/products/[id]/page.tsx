import ButtonAddToCart from '@/app/_Componentes/Button/ButtonAddToCart'
import Image from 'next/image'

export default async function  SpecificProduct({params}:{params: Promise<{id:string}>}) {
    const {id}= await params
const res=await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`,{
    method:'GET',
    headers:{'Content-Type':'application/json'}
})
const {data}=await res.json()
console.log(data)

  return (
    <div className='w-1/2 mx-auto text-center border border-purple-600 rounded-2xl p-3 my-5 '>
<div className=' space-y-1'>
    <Image height={200} width={200}  src={data?.imageCover} alt={data?.title} className='h-[250] mx-auto text-center' />
<p className='text-purple-600'>{data?.category.name} </p>
<p className=''>{data?.title} : <span className=' font-semibold text-purple-500'>{data?.brand.name}</span></p>
<p className=' '>{data?.description}</p>
</div>
<div className=' flex items-center justify-between w-3/4 mx-auto'>
    <p>{data?.price}EGP</p>
    <p><i className="fa-solid fa-star text-amber-300"></i> {data?.ratingsAverage}</p>
</div>
<ButtonAddToCart id={data?.id}/>
    </div>
  )
}
