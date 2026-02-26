import React, { useEffect, useState } from 'react'
import { auth, provider } from '../firebase'
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

function Login() {

    // ✅ user state
    const [user, setUser] = useState(null);

    // ✅ check login status
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });

        return () => unsubscribe();
    }, []);

    // ✅ Google Login
    const handleGoogleLogin = async () => {
        try {
            await signInWithPopup(auth, provider);
            alert("Login Successful ✅");
        } catch (error) {
            alert(error.message);
        }
    };

    // ✅ Logout
    const handleLogout = async () => {
        try {
            await signOut(auth);
            alert("Logout Successful ✅");
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className='h-[84vh] flex justify-center items-center bg-gradient-to-br from-gray-100 via-white to-gray-200'>

            <div className='w-[400px] bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl p-8 transition duration-500 hover:scale-[1.02]'>

                {/* Title */}
                <h1 className='text-3xl font-bold text-center text-gray-800 mb-6'>
                    {user ? `Welcome ${user.displayName} 👋` : "Welcome back 👋"}
                </h1>

                {/* If NOT logged in */}
                {!user && (
                    <>
                        <input
                            type="email"
                            placeholder='Enter your email'
                            className='w-full mb-4 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400'
                        />

                        <input
                            type="password"
                            placeholder='Enter your password'
                            className='w-full mb-2 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400'
                        />

                        <div className='text-right mb-4'>
                            <span className='text-blue-500 text-sm cursor-pointer hover:underline'>
                                Forgot Password?
                            </span>
                        </div>

                        <button className='w-full py-3 mb-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold'>
                            Log in
                        </button>

                        <p className='text-center text-sm text-gray-600 mb-4'>
                            Don’t have an account?
                            <span className='text-blue-500 cursor-pointer hover:underline ml-1'>
                                Signup
                            </span>
                        </p>

                        <button className='w-full flex items-center justify-center gap-2 py-3 mb-3 rounded-full bg-black text-white'>
                            <FaApple size={20} />
                            Log in with Apple
                        </button>

                        <button
                            onClick={handleGoogleLogin}
                            className='w-full flex items-center justify-center gap-2 py-3 rounded-full border border-gray-300 hover:bg-gray-100'
                        >
                            <FcGoogle size={20} />
                            Log in with Google
                        </button>
                    </>
                )}

                {/* ✅ If logged in → show logout */}
                {user && (
                    <div className='text-center'>
                        
                        <img
                            src={user.photoURL}
                            alt="profile"
                            className='w-20 h-20 rounded-full mx-auto mb-3'
                        />

                        <p className='mb-4 font-semibold'>{user.email}</p>

                        <button
                            onClick={handleLogout}
                            className='w-full py-3 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 transition'
                        >
                            Logout
                        </button>

                    </div>
                )}

            </div>

        </div>
    )
}

export default Login