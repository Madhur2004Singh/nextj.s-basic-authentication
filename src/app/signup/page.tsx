"use client"; // this makes sure it is a client component.
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios, { Axios } from "axios";
import { toast } from "react-hot-toast";

export default function SignupPage() {
    const router = useRouter();// When the user signsup then he must be sent to the login page.
    const [user, setUser] = React.useState({
        email: "",
        password: "",
        username: ""
    });

    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    useEffect(() => {
        if (user.email.length > 0 && user.password.length > 0 && user.username.length > 0) {
            setButtonDisabled(false);
        }
        else {
            setButtonDisabled(true);
        }
    }, [user])

    const onSignup = async () => {
        // It is async because it is talking to the database.
        try {
            setLoading(true);
            const response = await axios.post("/api/users/signup", user);
            console.log("Signup access", response.data);
            router.push("/login");// After successful signup user is directed to the login page.

        } catch (error: any) {
            console.log("Signup failed!", error.message);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 >{loading ? "Processing" : "Signup"}</h1>
            <hr />
            <label htmlFor="username">username</label>
            <input className="p-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600  bg-gray-800 text-white"
                id="username"
                type="text"
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
                placeholder="username"
            />

            <label htmlFor="email">email</label>
            <input className="p-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-gray-800 text-white"
                id="email"
                type="text"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                placeholder="email"
            />

            <label htmlFor="password">password</label>
            <input className="p-2 border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-gray-800 text-white"
                id="password"
                type="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                placeholder="password"
            />

            <button onClick={onSignup}
                className="p-2 border border-white rounded-lg mb-4 focus:outline-none focus:border-gray-600">
                {buttonDisabled ? "No Signup" : "Signup"}
            </button>
            <Link href="/login">Visit Login Page</Link>
        </div>
    )
}