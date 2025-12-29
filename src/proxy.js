import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";


export  async function proxy(request){

  const token = await getToken({req:request, secret:process.env.NEXTAUTH_SECRET})

    // let isAuthenticated = false;

    //Check if is invited user
   //const guestCookie = request.cookies.get('guest');
    //Check if connected

    //Check is Authenticated
    if(!token){
        const url = request.nextUrl.clone();
        url.pathname="/login";
        return NextResponse.redirect(url);
    }

    return NextResponse.next();
}

export const config={
        matcher :["/"]
    }


{/*
    import { NextResponse } from "next/server";

export function middleware(request) {
  const isGuest = request.cookies.get("guest")?.value === "true";

  if (!isGuest) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
*/}