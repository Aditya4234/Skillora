"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-2 bg-black/60 backdrop-blur-xl border-b border-white/5' : 'py-4 bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="text-3xl font-black tracking-tighter text-gradient hover:scale-105 transition-transform">
                            Skillora
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-10">
                        <Link href="/courses" className="text-sm font-semibold text-gray-400 hover:text-white transition-all hover:scale-110">Courses</Link>
                        <Link href="/contact" className="text-sm font-semibold text-gray-400 hover:text-white transition-all hover:scale-110">Contact</Link>
                        {user ? (
                            <>
                                <Link href="/dashboard" className="text-sm font-semibold text-gray-400 hover:text-white transition-all hover:scale-110">Dashboard</Link>
                                <div className="flex items-center gap-6 border-l border-white/10 pl-8">
                                    <div className="flex flex-col items-end">
                                        <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Student</span>
                                        <span className="text-xs font-bold text-white">{user.name}</span>
                                    </div>
                                    <Button variant="outline" onClick={logout} className="py-2 px-5 text-xs font-bold rounded-xl border-white/10 hover:bg-white/5">Logout</Button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link href="/auth/login" className="text-sm font-semibold text-gray-400 hover:text-white transition-all">Login</Link>
                                <Link href="/auth/register">
                                    <Button variant="gradient" className="rounded-xl px-7 py-2.5 font-bold shadow-lg shadow-blue-500/20">Get Started</Button>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-gray-400 hover:text-white p-2 transition-colors"
                        >
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 8h16M4 16h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-black/95 backdrop-blur-2xl border-b border-white/5 py-8 px-6 space-y-6 animate-in slide-in-from-top-full duration-500">
                    <Link href="/courses" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-bold text-gray-300 hover:text-white">Courses</Link>
                    <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-bold text-gray-300 hover:text-white">Contact</Link>
                    {user ? (
                        <>
                            <Link href="/dashboard" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-bold text-gray-300 hover:text-white">Dashboard</Link>
                            <div className="pt-8 border-t border-white/5">
                                <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-black mb-4">Signed in as {user.name}</p>
                                <Button variant="outline" onClick={logout} className="w-full py-4 rounded-2xl text-lg font-bold">Logout</Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/auth/login" onClick={() => setIsMenuOpen(false)} className="block text-2xl font-bold text-gray-300 hover:text-white">Login</Link>
                            <Link href="/auth/register" onClick={() => setIsMenuOpen(false)} className="block pt-4">
                                <Button variant="gradient" className="w-full py-4 rounded-2xl text-lg font-bold shadow-2xl">Start Learning Free</Button>
                            </Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
