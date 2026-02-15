import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export async function middleware(request: NextRequest) {
   const token= await getToken({req:request})


if(token){

  if(request.nextUrl.pathname=='/login'||request.nextUrl.pathname=='/register'){
      return NextResponse.redirect(new URL('/', request.url))

  }else
    return NextResponse.next()
}

else{
  if(request.nextUrl.pathname=='/cart'||request.nextUrl.pathname=='/wishlist'||request.nextUrl.pathname.includes('/products/')){
          return NextResponse.redirect(new URL('/login', request.url))

  }else

    return NextResponse.next()

}
}
 
export const config = {
  matcher: ['/login','/register','/cart','/wishlist','/products/:path*']
}
//'/cart','/products/:path*','/wishlist'