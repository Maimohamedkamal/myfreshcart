'use client'
import Image from 'next/image'
import  { useContext, useEffect } from 'react'

import logo from '../../../../public/images/freshcart-logo.svg'
import Link from 'next/link'
import {  useSession } from "next-auth/react"
import { usePathname } from 'next/navigation'
import { CartContex } from '@/CartContext/CartContext'
import { getUserCart } from '@/cartActions/getUserCart'
import { ProductCartType } from '@/types/CarType'
import ThreeDotsMenu from '../ThreeDotesMenue/ThreeDotesMenue'


export default function Navbar() {

    const{cartCount,setCartCount}=useContext(CartContex)!


async function getUserCartProduct(){
const res= await getUserCart()
if(res?.status=="success"){
  console.log(res)
      let allcount=0
  res.data.products.forEach((countt:ProductCartType)=>{
     allcount +=countt.count
  })
  setCartCount(allcount)
       console.log(allcount)


  }
}
 


useEffect(()=>{
    function sign(){
getUserCartProduct()

    }
    sign()
},[])

    console.log(cartCount)
 const path= usePathname()
 console.log(path)






  const { data: session } = useSession()



  return (
    <div className=' w-full  bg-purple-400 z-10  fixed top-0 start-0 end-0'>
        <nav className='w-[80%] mx-auto flex flex-col md:flex-row items-center justify-between p-4 '>
            <div className="left flex items-center gap-3">
<Link href={'/'}> <Image loading="eager" src={logo} alt='logo'/></Link>
                <ul className=' flex gap-3'>
            <li ><Link  className={path === '/' ? 'active' : ''} href={'/'}>Home</Link></li>
        
            <li><Link  className={path === '/products' ? 'active' : ''}  href={'/products'}>Products</Link></li>
              {session && <li className=' relative'>  <Link className={path === '/cart' ? 'active' : ''}  href={'/cart'}>Cart  </Link></li>}
          { cartCount>0 && session &&  <i className="fa-solid fa-cart-flatbed  text-2xl  relative "><span className=' text-[11px] text-white  absolute top-1/4 start-1/2'>{cartCount}</span></i> }
          {session && <li><Link className={path === '/wishlist' ? 'active' : ''}  href={'/wishlist'}>Wishlist</Link></li>}
          {session && <li><Link className={path === '/allorders' ? 'active' : ''}  href={'/allorders'}>MyOrders</Link></li>}
          
            <li><Link className={path === '/categories' ? 'active' : ''}  href={'/categories'}>Categories</Link></li>
            <li>< Link className={path === '/brand' ? 'active' : ''}   href={'/brand'}>Brand</Link></li>
                </ul>
            </div>



            <div className="right">

<ul className='flex gap-3'>
    {!session? <><li><i className='fa-brands fa-facebook-f'></i></li>
    <li><i className='fa-brands fa-twitter'></i></li>
    <li><i className='fa-brands fa-youtube'></i></li>
    <li><i className='fa-brands fa-instagram'></i></li>
    <li><i className='fa-brands fa-linkedin'></i></li>
    <li><Link href={'/register'}>Register</Link></li>
    <li><Link href={'/login'}>Login</Link></li> </>
     : <div className='flex items-center justify-between w-full'> <p className='text-xl'>Hello {session?.user.name}</p>
         <ThreeDotsMenu/>

          </div>


}
   
</ul>
 
            </div>
        </nav>
    </div>
  )
}
