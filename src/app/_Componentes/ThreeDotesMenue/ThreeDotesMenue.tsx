


'use client'
import {  signOut, useSession } from "next-auth/react"
import Link from "next/link"
import { useState } from "react"

export default function ThreeDotsMenu() {

  const { data: session } =useSession()
console.log(session)


    function logOut(){
    signOut({
        callbackUrl:'/login'
    })
}

  const [open, setOpen] = useState(false)

  return (
    <div className="relative inline-block text-left">
      
      <button onClick={() => setOpen(!open)}className="text-2xl px-2 cursor-pointer ">⋮</button>

      {open && (
        <div className="absolute w-fit right-0 mt-2  z-20 bg-purple-400 shadow-lg  rounded-lg border">
          <button className="block w-full text-left px-4 py-2 hover:bg-gray-100"> <p>{session?.user.email}</p></button>
          <button className="block w-full text-left px-4 py-2 hover:bg-gray-100"><Link href={'/ChangePassword'}>ChangePassword</Link></button>
          <button  onClick={logOut}  className="block w-full cursor-pointer text-left px-4 py-2 hover:bg-gray-100">SignOut</button>
        </div>
      )}
    </div>
  )
}
