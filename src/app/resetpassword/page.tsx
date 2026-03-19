"use client"

import axios from "axios";
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";

export default function ResetPasswordPage() {
    const [token, setToken] = useState("");
    const [password, setPassword] = useState("");
    useEffect(() => {
        const urlToken = window.location.search.split("=")[1];
        setToken(urlToken);
    }, []);

    const resetPassword = async () => {
        try {
            await axios.post("/api/users/resetpassword", { token, password });
            toast.success("Password reset successful");
        } catch (error: any) {
            const message = error.response?.data?.error || error.message;
            toast.error(message);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">

            <h1>Reset Password</h1>

            <input
                className="p-2 border rounded-lg mt-4 bg-gray-800"
                type="password"
                placeholder="Enter new password"
                value={password}

                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                onClick={resetPassword}
                className="p-2 border rounded-lg mt-4 hover:bg-white hover:text-black"
            >
                Reset Password
            </button>

        </div>
    );
}