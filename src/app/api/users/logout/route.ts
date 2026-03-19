import { NextResponse } from "next/server";
// We will do the logout in the profile page.

export async function GET(){
    try {
        const response=NextResponse.json({message:"Logout successful!",success:true});
        response.cookies.set("token","",{httpOnly:true,expires:new Date(0),path:"/"})
        return response;
    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:500});
    }
}