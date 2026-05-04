import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaGoogle } from "react-icons/fa";
import { useForm } from "react-hook-form"
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [message, setMessage] = useState("")
    const { loginUser, signInWithGoogle } = useAuth();
    const navigate = useNavigate()
    const location = useLocation()
    const redirectTo = location.state?.from || "/"
    const { register, handleSubmit, formState: { errors } } = useForm()

    const onSubmit = async (data) => {
        try {
            await loginUser(data.email, data.password);
            navigate(redirectTo, { replace: true })
        } catch (error) {
            setMessage("Please provide a valid email and password")
            console.error(error)
        }
    }

    const handleGoogleSignIn = async () => {
        try {
            await signInWithGoogle();
            navigate(redirectTo, { replace: true })
        } catch (error) {
            setMessage("Google sign in failed. Please try again.")
            console.error(error)
        }
    }

  return (
    <section className='flex min-h-[calc(100vh-180px)] items-center justify-center py-10'>
        <div className='premium-panel grid w-full max-w-4xl overflow-hidden lg:grid-cols-[0.9fr_1.1fr]'>
            <div className="hidden bg-gradient-to-br from-primary via-success to-accent p-8 text-white lg:flex lg:flex-col lg:justify-between">
                <div>
                    <p className="text-sm font-bold uppercase tracking-wide text-white/80">HindiReads account</p>
                    <h1 className="mt-4 text-4xl font-black leading-tight">Login to buy, save favourites and track orders.</h1>
                </div>
                <p className="text-sm leading-7 text-white/85">Browsing is open for everyone. Cart, favourites and checkout are protected for a better user experience.</p>
            </div>

            <div className='p-6 md:p-10'>
                <h2 className='text-3xl font-black text-ink dark:text-white'>Welcome back</h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Continue to your Hindi books shelf.</p>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-4">
                    <div>
                        <label className='mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200' htmlFor="email">Email</label>
                        <input 
                            {...register("email", { required: true })} 
                            type="email"
                            id="email"
                            placeholder='Email address'
                            className='input-premium'
                        />
                        {errors.email && <p className="mt-1 text-xs font-bold text-Favorite">Email is required</p>}
                    </div>
                    <div>
                        <label className='mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200' htmlFor="password">Password</label>
                        <input 
                            {...register("password", { required: true })} 
                            type="password"
                            id="password"
                            placeholder='Password'
                            className='input-premium'
                        />
                        {errors.password && <p className="mt-1 text-xs font-bold text-Favorite">Password is required</p>}
                    </div>
                    {message && <p className='rounded-xl bg-red-50 p-3 text-sm font-bold text-Favorite dark:bg-red-500/10'>{message}</p>}
                    <button className='btn-primary w-full'>Login</button>
                </form>

                <p className='mt-5 text-sm font-semibold text-slate-500 dark:text-slate-400'>
                    Don't have an account? <Link to="/register" state={{ from: redirectTo }} className='font-black text-primary hover:underline'>Register</Link>
                </p>

                <button onClick={handleGoogleSignIn} className='btn-secondary mt-5 w-full'>
                    <FaGoogle />
                    Sign in with Google
                </button>
            </div>
        </div>
    </section>
  )
}

export default Login
