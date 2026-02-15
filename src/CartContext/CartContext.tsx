
'use client'

import { createContext, useState, ReactNode } from "react"

type CartContexType = {
  cartCount: number
  setCartCount: React.Dispatch<React.SetStateAction<number>>
}


export const CartContex = createContext<CartContexType | null>(null)

type CartContextProviderProps = {
  children: ReactNode
}

export function CartContextProvider({ children }: CartContextProviderProps) {
  const [cartCount, setCartCount] = useState<number>(0)

  return (
    <CartContex.Provider value={{ cartCount, setCartCount }}>
      {children}
    </CartContex.Provider>
  )
}


