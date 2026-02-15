
'use client'
import { addProductToWidhlist } from '@/app/wishlistAction/addProductToWish'
import { toast } from 'sonner'

export default function ButtonAddToWhish({id}:{id:string}) {
    
   
async function addToWishList(id:string){
       const res= await addProductToWidhlist(id)
       console.log(res)
       if(res.status=='success'){
        toast.success(res.message,{
            duration:2000,
            position:'top-center'
        })
       }

}


  return (
    <div>
      <button onClick={()=>addToWishList(id)} className=' cursor-pointer bg-yellow-400 rounded-xl p-2 my-1  w-full text-white'><i className="fa-solid fa-bookmark text-yellow-600"></i>Add To Wishlist</button>

    </div>
  )
}
