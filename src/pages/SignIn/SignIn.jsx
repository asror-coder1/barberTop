import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './SignIn.module.css';

const SignIn = () => {
    const [showPassword, setShowPassword] = useState(false);
    
    return (
        <main className="flex min-h-screen bg-surface font-body text-on-surface antialiased overflow-hidden">
            {/* Left Section: Atmospheric Image */}
            <section className="hidden lg:flex w-1/2 relative overflow-hidden bg-primary-container">
                <div className="absolute inset-0 opacity-60">
                    <img 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                        alt=""
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiPNTzwxdAI6HskNkJM7SyKB-NvSeZMH0ImmxGsL_dc7nsy2cfU-TGs4MHdHM8rmFPbvXwKMTEOGIf3_-Rxq4emFvfjuKWL-MEn-f9JnLdoH9gjFUv1zIKZrlLKePRM2gBlz1XvbJppuvBhrLxOr0y1NON_3DGDSEw2Tsj_aPXuZFT3kApVknLq3AmCILSusEdyZzfnIAxkIMkqfsBRUpCtLDOVoPka3Kx72Y3OFnJZ2mXpGH5T2bBrQ-7ZWmutM2_9tBxELvMNQ"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent"></div>
                <div className="relative z-10 mt-auto p-20 w-full max-w-2xl">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-fixed font-semibold text-xs tracking-widest uppercase mb-6">
                        Est. 2024
                    </span>
                    <h1 className="font-headline text-5xl font-bold text-on-primary leading-tight mb-6">
                        Redefining the <br/>
                        <span className="text-secondary-container">Modern Grooming</span> Experience
                    </h1>
                    <p className="text-on-primary-container text-lg leading-relaxed font-light max-w-md">
                        Welcome back to the atelier. Sign in to manage your bespoke grooming appointments and preferences.
                    </p>
                </div>
                {/* Floating Decorative Element */}
                <div className={`absolute top-1/4 -right-12 w-64 h-64 ${styles['glass-panel']} rounded-3xl border-outline-variant/10 border p-8 transform rotate-6`}>
                    <div className="space-y-4">
                        <div className={`w-12 h-12 rounded-xl ${styles['gilt-gradient']} flex items-center justify-center`}>
                            <span className={`${styles['material-symbols-outlined']} text-on-primary`}>content_cut</span>
                        </div>
                        <div className="space-y-2">
                            <div className="h-2 w-3/4 bg-on-surface-variant/20 rounded"></div>
                            <div className="h-2 w-1/2 bg-on-surface-variant/10 rounded"></div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Right Section: Login Form */}
            <section className="w-full lg:w-1/2 flex flex-col bg-surface relative overflow-y-auto">
                <header className={`flex justify-between items-center px-8 lg:px-12 py-8 sticky top-0 z-20 ${styles['glass-panel']}`}>
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center">
                            <img src="/BarberTopLOgo.svg" alt="BarberTop Logo" width="48" height="48" />
                        </Link>
                        <span className="font-label text-[10px] uppercase tracking-[0.2em] text-secondary font-bold pt-1">Atelier</span>
                    </div>
                </header>
                <div className="flex-grow flex items-center justify-center p-8 lg:p-12">
                    <div className="w-full max-w-md">
                        <div className="mb-12">
                            <h2 className="font-headline text-3xl font-bold text-on-background mb-3">Sign In</h2>
                            <p className="text-on-surface-variant text-sm">Enter your credentials to access your BarberTop account</p>
                        </div>
                        <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert("Sign In functionality to be implemented.") }}>
                            {/* Google Auth Button */}
                            <button className="w-full flex items-center justify-center gap-4 py-4 px-6 rounded-xl bg-surface-container-lowest text-on-surface font-semibold text-sm border-outline-variant/20 border hover:bg-surface-container-low transition-all duration-300" type="button">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                                </svg>
                                Continue with Google
                            </button>
                            <div className="relative flex items-center gap-4">
                                <div className="flex-grow h-px bg-outline-variant/30"></div>
                                <span className="text-xs font-label text-on-surface-variant/60 uppercase tracking-widest">or email</span>
                                <div className="flex-grow h-px bg-outline-variant/30"></div>
                            </div>
                            <div className="space-y-6">
                                {/* Email Field */}
                                <div className="group relative">
                                    <label className="block font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold mb-2 ml-1">Email Address</label>
                                    <input className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-secondary px-4 py-4 rounded-xl outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface font-body" placeholder="name@atelier.com" type="email" required/>
                                </div>
                                {/* Password Field */}
                                <div className="group relative">
                                    <div className="flex justify-between items-center mb-2 px-1">
                                        <label className="block font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-semibold">Password</label>
                                        <a className="text-[10px] uppercase tracking-widest font-semibold text-secondary hover:text-secondary-container transition-colors" href="#">Forgot Password?</a>
                                    </div>
                                    <div className="relative">
                                        <input className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-secondary px-4 py-4 rounded-xl outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface font-body" placeholder="••••••••" type={showPassword ? "text" : "password"} required/>
                                        <button onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-on-surface transition-colors" type="button">
                                            <span className={styles['material-symbols-outlined']}>{showPassword ? 'visibility_off' : 'visibility'}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <button className={`w-full ${styles['gilt-gradient']} text-on-primary font-headline font-bold py-5 rounded-2xl shadow-lg shadow-secondary/10 hover:shadow-secondary/20 transform hover:-translate-y-0.5 transition-all duration-300`} type="submit">
                                Sign In to Account
                            </button>
                        </form>
                        <p className="mt-12 text-center text-sm text-on-surface-variant">
                            Don't have an account? 
                            <Link to="/signup" className="text-primary font-bold hover:text-secondary transition-colors underline decoration-secondary/30 underline-offset-4 ml-1">Create an account</Link>
                        </p>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default SignIn;
