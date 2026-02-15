

 'use client'

import { clearUserCart } from '@/cartActions/clearUserCart'
import { getUserCart } from '@/cartActions/getUserCart'
import { removeItemFromCart } from '@/cartActions/removeitemfromcart'
import { updateCounInCart } from '@/cartActions/updateCountOfCart'
import { CartContex } from '@/CartContext/CartContext'
import { ProductCartType } from '@/types/CarType'
import Image from 'next/image'
import Link from 'next/link'
import  { useContext, useEffect, useState } from 'react'
import { toast } from 'sonner'





export default function Cart() {
  const{cartCount,setCartCount}=useContext(CartContex)!

  const [currentid,setcurrentid]=useState('')
const[spinner,setspinner]=useState(false)
const[disable,setdisable]=useState(false)
const[disablespinner,setdisablespinner]=useState(false)
  const [productincart,setproductincart]=useState([])
const[loading,setloading]=useState(true)
const[totalprice,settotalprice]=useState(0)
const[cartid,setCartid]=useState('')
  async function getUserCartProduct(){
const res= await getUserCart()

if(res?.status=="success"){
  settotalprice(res.data.totalCartPrice)
  console.log(res)
  console.log(res.cartId)
  setCartid(res.cartId)
      let allcount=0
  res.data.products.forEach((countt:ProductCartType)=>{
     allcount +=countt.count
  })
  setCartCount(allcount)
       console.log(allcount)

  console.log(res.data.products)
  setproductincart(res.data.products)
  setloading(false)

}else{

    setloading(false)
}
  }



  useEffect(()=>{
    function sign(){
      getUserCartProduct()

    }
sign()
  },[])




  async function deletitemfromcart(id:string){
    setdisable(true)
    setdisablespinner(true)

  const res=await removeItemFromCart(id)
console.log(res)
  if(res.status=='success'){
setdisable(false)
setdisablespinner(false)
settotalprice(res.data.totalCartPrice)

    let allcount=0
  res.data.products.forEach((countt:ProductCartType)=>{
     allcount +=countt.count
  })
  setCartCount(allcount)
       console.log(allcount)

        setproductincart(res.data.products)

    toast.success('product removed successfully',{
        duration:2000,
        position:'top-center'
    })

  }else{
    setdisable(false)
setdisablespinner(false)
  }

 

}
async function deletCart(){
 const res= await clearUserCart()
console.log(res)
if(res.message=='success'){
    toast.success('your cart deleted successfully',{
        duration:2000,
        position:'top-center'
    })
    setproductincart([])
}
}

async function updatCartCountt(id:string,count:string,sign:string){
    setspinner(true)
   
      setcurrentid(id)
setdisablespinner(true)
setdisable(true)
  const res= await updateCounInCart(id,count)

  console.log(res)
  if(res?.status=='success'){
    setspinner(false)
    setdisablespinner(false)
    setdisable(false)

if(sign=='+'){
  setCartCount(cartCount+1)
settotalprice(res.data.totalCartPrice)

}else if(sign=='-'){

  setCartCount(cartCount-1)
settotalprice(res.data.totalCartPrice)

}


  console.log(res.data.products)
  setproductincart(res.data.products)
  toast.success('your cart count updated successfully',{
    duration:2000,
    position:'top-center'
  })

  }

}


  return (
    <div className=" my-3 w-2/3 mx-auto">
{ loading?
<div className="loader mx-auto my-20">
  <svg
    id="pegtopone"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 100 100"
  >
    <defs>
      <filter id="shine">
        <feGaussianBlur stdDeviation="3"></feGaussianBlur>
      </filter>
      <mask id="mask">
        <path
          d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
          fill="white"
        ></path>
      </mask>
      <radialGradient
        id="gradient-1"
        cx="50"
        cy="66"
        fx="50"
        fy="66"
        r="30"
        gradientTransform="translate(0 35) scale(1 0.5)"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="black" stopOpacity="0.3"></stop>
        <stop offset="50%" stopColor="black" stopOpacity="0.1"></stop>
        <stop offset="100%" stopColor="black" stopOpacity="0"></stop>
      </radialGradient>
      <radialGradient
        id="gradient-2"
        cx="55"
        cy="20"
        fx="55"
        fy="20"
        r="30"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="white" stopOpacity="0.3"></stop>
        <stop offset="50%" stopColor="white" stopOpacity="0.1"></stop>
        <stop offset="100%" stopColor="white" stopOpacity="0"></stop>
      </radialGradient>
      <radialGradient
        id="gradient-3"
        cx="85"
        cy="50"
        fx="85"
        fy="50"
       xmlnsXlink="#gradient-2"
      ></radialGradient>
      <radialGradient
        id="gradient-4"
        cx="50"
        cy="58"
        fx="50"
        fy="58"
        r="60"
        gradientTransform="translate(0 47) scale(1 0.2)"
       xmlnsXlink="#gradient-3"
      ></radialGradient>
      <linearGradient
        id="gradient-5"
        x1="50"
        y1="90"
        x2="50"
        y2="10"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="black" stopOpacity="0.2"></stop>
        <stop offset="40%" stopColor="black" stopOpacity="0"></stop>
      </linearGradient>
    </defs>
    <g>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="currentColor"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-1)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="none"
        stroke="white"
        opacity="0.3"
        strokeWidth="3"
        filter="url(#shine)"
        mask="url(#mask)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-2)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-3)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-4)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-5)"
      ></path>
    </g>
  </svg>
  <svg
    id="pegtoptwo"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 100 100"
  >
    <defs>
      <filter id="shine">
        <feGaussianBlur stdDeviation="3"></feGaussianBlur>
      </filter>
      <mask id="mask">
        <path
          d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
          fill="white"
        ></path>
      </mask>
      <radialGradient
        id="gradient-1"
        cx="50"
        cy="66"
        fx="50"
        fy="66"
        r="30"
        gradientTransform="translate(0 35) scale(1 0.5)"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="black" stopOpacity="0.3"></stop>
        <stop offset="50%" stopColor="black" stopOpacity="0.1"></stop>
        <stop offset="100%" stopColor="black" stopOpacity="0"></stop>
      </radialGradient>
      <radialGradient
        id="gradient-2"
        cx="55"
        cy="20"
        fx="55"
        fy="20"
        r="30"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="white" stopOpacity="0.3"></stop>
        <stop offset="50%" stopColor="white" stopOpacity="0.1"></stop>
        <stop offset="100%" stopColor="white" stopOpacity="0"></stop>
      </radialGradient>
      <radialGradient
        id="gradient-3"
        cx="85"
        cy="50"
        fx="85"
        fy="50"
       xmlnsXlink="#gradient-2"
      ></radialGradient>
      <radialGradient
        id="gradient-4"
        cx="50"
        cy="58"
        fx="50"
        fy="58"
        r="60"
        gradientTransform="translate(0 47) scale(1 0.2)"
       xmlnsXlink="#gradient-3"
      ></radialGradient>
      <linearGradient
        id="gradient-5"
        x1="50"
        y1="90"
        x2="50"
        y2="10"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="black" stopOpacity="0.2"></stop>
        <stop offset="40%" stopColor="black" stopOpacity="0"></stop>
      </linearGradient>
    </defs>
    <g>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="currentColor"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-1)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="none"
        stroke="white"
        opacity="0.3"
        strokeWidth="3"
        filter="url(#shine)"
        mask="url(#mask)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-2)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-3)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-4)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-5)"
      ></path>
    </g>
  </svg>
  <svg
    id="pegtopthree"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 100 100"
  >
    <defs>
      <filter id="shine">
        <feGaussianBlur stdDeviation="3"></feGaussianBlur>
      </filter>
      <mask id="mask">
        <path
          d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
          fill="white"
        ></path>
      </mask>
      <radialGradient
        id="gradient-1"
        cx="50"
        cy="66"
        fx="50"
        fy="66"
        r="30"
        gradientTransform="translate(0 35) scale(1 0.5)"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="black" stopOpacity="0.3"></stop>
        <stop offset="50%" stopColor="black" stopOpacity="0.1"></stop>
        <stop offset="100%" stopColor="black" stopOpacity="0"></stop>
      </radialGradient>
      <radialGradient
        id="gradient-2"
        cx="55"
        cy="20"
        fx="55"
        fy="20"
        r="30"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="white" stopOpacity="0.3"></stop>
        <stop offset="50%" stopColor="white" stopOpacity="0.1"></stop>
        <stop offset="100%" stopColor="white" stopOpacity="0"></stop>
      </radialGradient>
      <radialGradient
        id="gradient-3"
        cx="85"
        cy="50"
        fx="85"
        fy="50"
       xmlnsXlink="#gradient-2"
      ></radialGradient>
      <radialGradient
        id="gradient-4"
        cx="50"
        cy="58"
        fx="50"
        fy="58"
        r="60"
        gradientTransform="translate(0 47) scale(1 0.2)"
       xmlnsXlink="#gradient-3"
      ></radialGradient>
      <linearGradient
        id="gradient-5"
        x1="50"
        y1="90"
        x2="50"
        y2="10"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="black" stopOpacity="0.2"></stop>
        <stop offset="40%" stopColor="black" stopOpacity="0"></stop>
      </linearGradient>
    </defs>
    <g>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="currentColor"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-1)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="none"
        stroke="white"
        opacity="0.3"
        strokeWidth="3"
        filter="url(#shine)"
        mask="url(#mask)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-2)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-3)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-4)"
      ></path>
      <path
        d="M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"
        fill="url(#gradient-5)"
      ></path>
    </g>
  </svg>
</div> : productincart.length>0? 
<div>
<div className=' w-full flex justify-between items-center'>
 TotalPrice:  {totalprice} EGP
 <button className='bg-purple-500 p-2 rounded-md cursor-pointer my-1 ' onClick={deletCart}>Clear Cart</button>

</div>
<div className="relative overflow-x-auto shadow-xs rounded-base border border-default">
  <table className="w-full text-sm text-left rtl:text-right ">
    <thead className="text-sm  bg-neutral-secondary-medium border-b border-default-medium">
      <tr >
        <th scope="col" className="px-16 py-3">
          <span className="sr-only">Image</span>
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Product
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Qty
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Price
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
     {productincart?.map((prod:ProductCartType)=>{
      return  <tr key={prod.product.id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
        <td className="p-4 ">
          <Image height={200} width={200}  src={prod.product.imageCover} className="imgincart w-16 md:w-24 max-w-full max-h-full" alt={prod.product.title}/>
        </td>
        <td className="px-6 py-4 font-semibold text-heading">{prod.product.title}</td>
        <td className="px-6 py-4">
          <form className="max-w-xs mx-auto">
            <div className="relative flex   items-center">
              <button disabled={disablespinner} onClick={()=>updatCartCountt(prod.product.id, `${prod.count-1}`,'-')} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className="  border-purple-600 text-black disabled:cursor-not-allowed   disabled:bg-gray-400   flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                <svg  className=" w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
              </button>
              {currentid==prod.product.id? spinner? 
               <div role="status" >
               <svg   className="    inline text-purple-500 mx-3  w-8 h-8 text-neutral-tertiary animate-spin fill-purple" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
               <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
               <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
               </svg>
               </div>
              :<input type="text" id="counter-input-1" data-input-counter className="mx-3 shrink-0 text-heading border-0 bg-transparent text-sm font-normal focus:outline-none focus:ring-0 max-w-10 text-center"   defaultValue={prod.count} required />
               :<input type="text" id="counter-input-1" data-input-counter className="mx-3 shrink-0 text-heading border-0 bg-transparent text-sm font-normal focus:outline-none focus:ring-0 max-w-10 text-center"  defaultValue={prod.count} required />}
              <button disabled={disablespinner}  onClick={()=>updatCartCountt(prod.product.id, `${prod.count+1}`,'+')} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className="   border-purple-600 text-black disabled:cursor-not-allowed   disabled:bg-gray-400   flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
              </button>
            </div>
          </form>
        </td>
        <td className="px-6 py-4 font-semibold text-heading">{prod.price * prod.count} GEP</td>
        <td className="px-6 py-4">
              <button disabled={disable}  onClick={()=>{deletitemfromcart(prod.product.id)}} className=" bg-red-300 text-black px-4 py-2 rounded  disabled:bg-gray-400 disabled:text-gray-700 disabled:underline disabled:cursor-not-allowed cursor-pointer"> Remove</button>
        </td>
      </tr>
    
      
     })}
    </tbody>
   
  </table>
  <div className='flex justify-center items-center gap-5 w-3/4 mx-auto  my-2'>
     <Link href={`/CheckOut/${cartid}`}>    <button  className=' mx-auto rounded-md my-2 p-2 bg-purple-500 text-center cursor-pointer'>CheckOut By Visa</button></Link>
    <Link href={`/CheckOutFormbycash/${cartid}`}>    <button  className='  mx-auto rounded-md my-2 p-2 bg-purple-500 text-center cursor-pointer'>CheckOut By Cash</button></Link>
 
  </div>
</div>
</div> :<p className=' text-center text-2xl text-purple-600  '>your cart is empty</p>}



      



    </div>
  )
}

