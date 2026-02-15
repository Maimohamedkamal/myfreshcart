import React from 'react'
import Mainswiper from './_Componentes/Mainswiper'
import Categoriesswiper from './_Componentes/Categoriesswiper'
import DisplayAllProduct from './_Componentes/DisplayAllProduct'
import { getCategories } from '@/API/getCategoriesapi'
import { getallproducts } from '@/API/getallproductsapi'

export default async function Home() {
  const data=await getCategories()
  const info = await getallproducts()

  return (
    <div>
      <Mainswiper/>
      <Categoriesswiper categorey={data} />
      <DisplayAllProduct data={info}/>
    </div>
  )
}
