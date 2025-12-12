import { NextResponse } from "next/server";

export function middleware(req:any){
    const token = req.cookies.get("token")?.value||null;

    const protectedRoute = ["/cart", "/address"];

    if(protectedRoute.includes(req.nextUrl.pathname)){
        if(!token){
            return NextResponse.redirect(new URL("/login",req.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/cart", "/address"]
};