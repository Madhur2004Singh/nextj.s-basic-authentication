// this is the frontend part

"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios"; // Changed from { Axios }
import toast from "react-hot-toast";

export default function LoginPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: "",
        password: "",
    });

    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const onLogin = async () => {
        try {
            setLoading(true);
            const response = await axios.post("/api/users/login", user);
            console.log("Login Success", response.data);
            toast.success("Login Success!")

            router.push("/profile");
        }
        catch (error: any) {
            console.log("FULL ERROR:", error);

            const message =
                error.response?.data?.error ||
                error.message ||
                "Login failed";
            console.log("login error:", message);


            toast.error(message);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (user.email.length > 0 && user.password.length > 0) { setButtonDisabled(false); }
        else { setButtonDisabled(true); }
    }, [user])

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-black text-white">
            <h1>{loading ? "Processing" : "Login"}</h1>
            <hr className="w-full max-w-xs mb-4" />

            {/* Email Field */}
            <label htmlFor="email">Email</label>
            <input
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-gray-800 text-white"
                id="email"
                type="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                placeholder="Enter your email"
            />

            {/* Password Field */}
            <label htmlFor="password">Password</label>
            <input
                className="p-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-gray-600 bg-gray-800 text-white"
                id="password"
                type="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                placeholder="Enter your password"
            />

            <button
                disabled={buttonDisabled}
                onClick={onLogin}
                className="p-2 border border-white rounded-lg mb-4 hover:bg-white hover:text-black transition-all focus:outline-none focus:border-gray-600"
            >
                Login
            </button>

            <Link href="/signup" className="text-blue-400 hover:underline">
                Don't have an account? Signup here
            </Link>
            <Link href="/forgotpassword" className="text-blue-400 hover:underline mt-2">Forgot Password!</Link>
        </div>
    )
}

/*
Understanding the catch error block.
- this block runs when something inside the try fail.
-Axios throws an error when the server returns status>=400.
-console.log("FULL ERROR:", error);=> This line logs the entire axios error object.
-const message =
    error.response?.data?.error ||
    error.message ||
    "Login failed";
=> This line logs the exact error message
 i) error.response?.data?.error-> This checks if the backend returned an error message
 for example_  In case of our backend while dealing with incorrect passowrd we sent the error: "Invalid Password"
 So axios recieved=> error.response.data.error = "Invalid Password".If this exists the message becomes 
 "Invalid password".
 ii) If the axios does not recieve any error message from the backend then it generates its own error message , here 
 referenced as error.message
 iii) If all the above two does not happen in that case error message "Login failed" is displayed.

 - Then message is logged.
 - The toast gives a pop up message which clearly tells the user the error.

 */