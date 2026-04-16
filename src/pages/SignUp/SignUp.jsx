import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleGoogleAuth = async () => {
        try {
            const { data } = await axios.get('http://localhost:8080/api/auth/google/url');
            console.log("Google auth response:", data);
            
            // Handle different possible response formats
            const authUrl = data?.url || data?.authUrl || data?.redirectUrl || 
                            (typeof data === 'string' && data.startsWith('http') ? data : null);
                            
            if (authUrl) {
                window.location.href = authUrl;
            } else {
                console.error("Invalid URL format received:", data);
                alert("Received invalid url from server");
            }
        } catch (error) {
            console.error('Google auth error:', error);
            alert(`Failed to initialize Google login: ${error.response?.data?.message || error.message}`);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('http://localhost:8080/api/auth/signup', {
                fullName: formData.full_name,
                email: formData.email,
                password: formData.password
            });
            alert('Registration successful!');
            // Save token or redirect to login (placeholder here)
            // localStorage.setItem("token", data.accessToken);
            navigate('/');
        } catch (error) {
            console.error('Sign up error:', error);
            alert(error.response?.data?.message || 'Failed to sign up');
        }
    };

    return (
        <main className="flex min-h-screen bg-surface font-body text-on-surface antialiased overflow-hidden">
            <style>
                {`
                    .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
                    .atelier-gradient { background: linear-gradient(135deg, #855300 0%, #fea619 100%); }
                    .glass-header { background: rgba(247, 249, 251, 0.7); backdrop-filter: blur(12px); }
                `}
            </style>
            {/* Left Section: Artistic Imagery */}
            <section className="hidden lg:flex lg:w-1/2 relative bg-primary-container items-end p-16">
                <div className="absolute inset-0 z-0">
                    <img alt="" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000" data-alt="dramatic cinematic close-up" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLHwbIa_Z79znIyAzTj-AwnfMViKD01oia0rm8hLsWmrHxvL7hClKXxn2oHTectR8XiiYqTqsDkVak36ewhJc_Y6xNMb9dJGqzE-pNHZxw2fG9njNcZpPC6tqej2U_ooAyemkRYfb9askzQZ9bpHR6Ktz9szTIHWVo61ylRTi3x2VNXCUPmHqpDX_s1AgMTutgWcuj5lFD5c0DFigUitSNyHTnJq8wiahsx7S8Ed4YWHqvuTzVyOk5_6WD1o_UenJbAai6fWyeLg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-container via-transparent to-transparent"></div>
                </div>
                <div className="relative z-10 max-w-lg">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label text-xs font-bold tracking-widest uppercase mb-6">
                        Est. 2024
                    </span>
                    <h1 className="font-headline text-5xl font-bold text-on-primary tracking-tight leading-[1.1] mb-6">
                        Mastery in Every <br /> <span className="text-secondary-container">Single Stroke.</span>
                    </h1>
                    <p className="text-on-primary-container text-lg max-w-md leading-relaxed">
                        Join the exclusive circle of The Modern Atelier. Experience grooming as a bespoke sartorial journey tailored to your unique identity.
                    </p>
                </div>
            </section>
            {/* Right Section: Registration Form */}
            <section className="w-full lg:w-1/2 flex flex-col bg-surface relative overflow-y-auto">
                <header className="flex justify-between items-center px-8 lg:px-12 py-8 glass-header sticky top-0 z-20">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center">
                            <img src="/BarberTopLOgo.svg" alt="BarberTop Logo" width="48" height="48" />
                        </Link>
                        <span className="font-label text-[10px] uppercase tracking-[0.2em] text-secondary font-bold pt-1">Atelier</span>
                    </div>
                </header>
                <div className="flex-grow flex items-center justify-center p-8 lg:p-12">
                    <div className="w-full max-w-md">
                        <div className="mb-10">
                            <h2 className="font-headline text-3xl font-bold text-primary mb-2">Create your account</h2>
                            <p className="text-on-surface-variant text-sm">Join the elite network of grooming professionals and clients.</p>
                        </div>
                        {/* Social Auth */}
                        <button onClick={handleGoogleAuth} type="button" className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl bg-surface-container-lowest border border-outline-variant border-opacity-20 hover:bg-surface-container transition-all group mb-8">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-5.38z" fill="#EA4335"></path>
                            </svg>
                            <span className="font-label font-semibold text-on-surface">Continue with Google</span>
                        </button>
                        <div className="relative flex items-center mb-8">
                            <div className="flex-grow border-t border-outline-variant border-opacity-20"></div>
                            <span className="px-4 text-[10px] font-bold uppercase tracking-widest text-outline">Or register with email</span>
                            <div className="flex-grow border-t border-outline-variant border-opacity-20"></div>
                        </div>
                        {/* Form */}
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="space-y-1.5">
                                <label className="font-label text-xs font-semibold text-on-surface-variant uppercase tracking-wider ml-1" htmlFor="full_name">Full Name</label>
                                <input onChange={handleChange} value={formData.full_name} required className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 text-on-surface placeholder-outline focus:ring-2 focus:ring-secondary transition-all" id="full_name" name="full_name" placeholder="E.g. Alexander Petrov" type="text" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="font-label text-xs font-semibold text-on-surface-variant uppercase tracking-wider ml-1" htmlFor="email">Email Address</label>
                                <input onChange={handleChange} value={formData.email} required className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 text-on-surface placeholder-outline focus:ring-2 focus:ring-secondary transition-all" id="email" name="email" placeholder="alexander@atelier.com" type="email" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="font-label text-xs font-semibold text-on-surface-variant uppercase tracking-wider ml-1" htmlFor="password">Password</label>
                                <div className="relative">
                                    <input onChange={handleChange} value={formData.password} required className="w-full bg-surface-container-low border-none rounded-xl px-5 py-4 text-on-surface placeholder-outline focus:ring-2 focus:ring-secondary transition-all" id="password" name="password" placeholder="••••••••" type={showPassword ? "text" : "password"} />
                                    <span onClick={() => setShowPassword(!showPassword)} className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant cursor-pointer select-none">
                                        {showPassword ? "visibility_off" : "visibility"}
                                    </span>
                                </div>
                            </div>
                            <div className="pt-4">
                                <button className="atelier-gradient w-full py-4 rounded-xl text-white font-headline font-bold text-lg shadow-xl shadow-secondary/10 hover:shadow-secondary/30 transition-all active:scale-[0.98]" type="submit">
                                    Create Account
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default SignUp;
