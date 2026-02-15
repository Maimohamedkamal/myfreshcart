
 'use client'

import  { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { getUserWhishlist } from '../wishlistAction/getUserWishlist'
import { removeItemFromWish } from '../wishlistAction/removeProductFromWish'
import ButtonAddToCart from '../_Componentes/Button/ButtonAddToCart'
import { WishlistItem } from '@/schema/Wishlist'
import Image from 'next/image'






export default function Wishlist() {

  
const [disable,setdisable]=useState(false)
  const  [productinwish,setproductinwish]=useState<WishlistItem>([])
const [loading,setloading]=useState(true)




  async function userWishlist (){
const  res= await getUserWhishlist()

if(res?.status=="success"){
  console.log(res)
  console.log(res.data)
  setproductinwish(res.data)
  setloading(false)

}else{

    setloading(false)
}
  }



  useEffect(()=>{
userWishlist()

  },[])




  console.log(productinwish)

  async function deletitemfromWishlist(id:string){
    setdisable(true)
  const res=await removeItemFromWish(id)
  if(res.status=='success'){
      console.log(productinwish)
console.log(res)
  setproductinwish(prev =>
      prev.filter(item=> item._id !== id)
    );
setdisable(false)
        // setproductinwish(res.data)

    toast.success('product removed successfully n',{
        duration:2000,
        position:'top-center'
    })

  }else{
  }
 

}



  return (
    <div className=" my-3 w-3/4 mx-auto">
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
</div> : productinwish.length>0? 
<div>

<div className=" relative overflow-x-auto shadow-xs rounded-base border border-default">
  <table className=" w-full text-sm text-left rtl:text-right ">
    <thead className="text-sm  bg-neutral-secondary-medium border-b border-default-medium">
      <tr >
        <th scope="col" className="px-16 py-3">
          <span className="sr-only">Image</span>
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Product
        </th>
        
        <th scope="col" className="px-6 py-3 font-medium">
          Price
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Add To Cart
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
     {productinwish?.map((prod:WishlistItem)=>{
      return  <tr key={prod._id} className="  bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
        <td className="p-4 ">
          <Image height={200} width={200} src={prod.imageCover} className="imgincart w-16 md:w-24 max-w-full max-h-full" alt={prod.title} />
        </td>
        <td className="px-6 py-4 font-semibold text-heading">{prod.title}</td>
       
        <td className="px-6 py-4 font-semibold text-heading">{prod.price} GEP</td>
        <td className="px-6 py-4 font-semibold text-heading"><ButtonAddToCart id={prod._id}/></td>
        <td className="px-6 py-4">
              <button disabled={disable} onClick={()=>deletitemfromWishlist(prod?._id)}   className=" bg-red-300 text-black px-4 py-2 rounded  disabled:bg-gray-400 disabled:text-gray-700 disabled:underline disabled:cursor-not-allowed cursor-pointer"> Remove</button>
        </td>
      </tr>
      
    
      
     })}
    </tbody>
  </table>
</div>
</div> :<p className=' text-center text-2xl text-purple-600 '>your wishlist is empty</p>}



      



    </div>
  )
}

