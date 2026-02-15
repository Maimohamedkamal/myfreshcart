import { getCategories } from "@/API/getCategoriesapi";
import Categoriesswiper from "../_Componentes/Categoriesswiper";


export default async function Categories() {

  const data=await getCategories()
  return (
    <div>
<h3 className=" text-center my-2 font-semibold text-xl">popular Categories</h3>
      <Categoriesswiper categorey={data} />
    </div>
  )
}
