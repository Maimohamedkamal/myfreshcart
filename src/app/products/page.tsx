import React from 'react'
import DisplayAllProduct from '../_Componentes/DisplayAllProduct'
import { getallproducts } from '@/API/getallproductsapi'

export default async function Products() {
const data= await getallproducts()


  return (
    <DisplayAllProduct data={data}/>
  
  )
}
