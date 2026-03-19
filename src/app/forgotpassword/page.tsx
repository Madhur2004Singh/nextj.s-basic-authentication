"use client"

import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const sendResetLink = async () => {
        try {
            setLoading(true);
            const res = await axios.post("/api/users/forgotpassword", { email });
            toast.success(res.data.message);
        } catch (error: any) {
            const message = error.response?.data?.error || error.message;
            toast.error(message);
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">

            <h1>{loading ? "Sending Email..." : "Forgot Password"}</h1>

            <input
                className="p-2 border rounded-lg mt-4 bg-gray-800"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button
                onClick={sendResetLink}
                className="p-2 border rounded-lg mt-4 hover:bg-white hover:text-black"
            >
                Send Reset Link
            </button>

        </div>
    );
}