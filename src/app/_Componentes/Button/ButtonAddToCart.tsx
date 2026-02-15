'use client'
import { addTOCart } from '@/cartActions/addCart'
import { CartContex } from '@/CartContext/CartContext'
import { ProductCartType } from '@/types/CarType'
import  { useContext } from 'react'
import { toast } from 'sonner'

export default function ButtonAddToCart({id}:{id:string}) {
  const{cartCount,setCartCount}=useContext(CartContex)!
  console.log(cartCount)
     async function addProductToCart(id:string){
      const data= await addTOCart(id)
      console.log('data',data)
      if(data.status=='success'){
          let allcount=0
  data.data.products.forEach((countt:ProductCartType)=>{
     allcount +=countt.count
  })
  setCartCount(allcount)
       console.log(allcount)
        toast.success(data.message,{
            duration:2000,
            position:'top-center'
        })
      }
    }

  return (
    <div>
      <button onClick={()=>addProductToCart(id)} className='bg-purple-500 rounded-xl p-2 my-1 w-full text-white cursor-pointer'> <i className="fa-solid fa-cart-shopping text-purple-800 cursor-pointer"></i>Add To Your Cart</button>

    </div>
  )
}
