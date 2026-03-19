"use client";

import axios from "axios";
import Link from "next/link";
import React,{useState,useEffect} from "react";

export default function VerifyEmailPage(){
    //
    const [token,setToken]=useState("");
    const [verified,setVerified]=useState(false);
    const [error,setError]=useState(false);

    const verifyUserEmail=async()=>{
        try {
            //
            await axios.post('/api/users/verifyemail',{token});
            setVerified(true);
        } catch (error:any) {
            setError(true);
            console.log(error.response.data);
            
        }
    }

    useEffect(()=>{
        const urlToken=window.location.search.split("=")[1];// Split the url on the basis of "=" sign the element on 
        // left is the 0th element and the one on the right is the 1st element.
        // Here we are trying to access the first element ,which wil be the token.

        setToken(urlToken || "");
    })

    useEffect(()=>{
       if(token.length>0){
        verifyUserEmail();
       }
    },[token]);


    return (
  <div className="flex flex-col items-center justify-center min-h-screen py-2">
    
    <h1 className="text-3xl font-bold mb-6">Verify Email</h1>

    {verified && (
      <div className="text-green-600 text-lg">
        Email verified successfully!
        <br />
        <Link href="/login" className="text-blue-500 underline">
          Go to Login
        </Link>
      </div>
    )}

    {error && (
      <div className="text-red-600 text-lg">
        Error verifying email. The token may be invalid or expired.
      </div>
    )}

    {!verified && !error && (
      <div className="text-gray-600 text-lg">
        Verifying your email...
      </div>
    )}

  </div>
);
}
