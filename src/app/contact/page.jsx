"use client";

import { useState } from "react";
import Button from "../../components/ui/Button";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        subject: "",
        message: "",
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        let newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = "Required";
        if (!formData.email.trim()) {
            newErrors.email = "Required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Invalid";
        }
        if (!formData.subject.trim()) newErrors.subject = "Required";
        if (!formData.message.trim()) newErrors.message = "Required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 5000);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    return (
        <div className="min-h-screen pt-28 pb-20 px-6">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="max-w-2xl">
                    <h1 className="text-4xl sm:text-6xl font-black tracking-tighter text-white mb-4">
                        Get in <span className="text-blue-500">Touch.</span>
                    </h1>
                    <p className="text-gray-400 text-lg font-medium">
                        We’d love to help you! Reach out for course info, support, or partnerships.
                    </p>
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:grid-cols-4 lg:grid-rows-2">

                    {/* Main Contact Form Tile */}
                    <div className="md:col-span-2 lg:col-span-2 lg:row-span-2 bento-card flex flex-col justify-between">
                        <div className="bento-glow" />
                        <div className="bento-inner">
                            <h2 className="text-2xl font-bold text-white mb-8">Send a Message</h2>
                            {submitted ? (
                                <div className="py-12 text-center animate-in zoom-in-95">
                                    <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4">Success!</h3>
                                    <p className="text-gray-400">We'll get back to you shortly.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-4">
                                        <div>
                                            <input
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                placeholder="Full Name"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                                            />
                                            {errors.fullName && <p className="text-red-500 text-xs mt-1 ml-1">{errors.fullName}</p>}
                                        </div>
                                        <div>
                                            <input
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="Email Address"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                                            />
                                            {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                                        </div>
                                        <div>
                                            <input
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                placeholder="Subject"
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-medium"
                                            />
                                            {errors.subject && <p className="text-red-500 text-xs mt-1 ml-1">{errors.subject}</p>}
                                        </div>
                                        <div>
                                            <textarea
                                                name="message"
                                                rows="4"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Your Message..."
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500 transition-all font-medium resize-none"
                                            ></textarea>
                                            {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
                                        </div>
                                    </div>
                                    <Button variant="gradient" className="w-full py-4 font-bold rounded-xl shadow-lg shadow-blue-500/10">
                                        Send Message
                                    </Button>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Contact Details Tiles */}
                    <div className="bento-card bg-blue-600/10">
                        <div className="bento-glow" />
                        <div className="bento-inner flex flex-col justify-between h-full">
                            <span className="text-2xl">✉️</span>
                            <div>
                                <h4 className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Email Support</h4>
                                <p className="text-lg font-bold text-white">support@skillora.in</p>
                            </div>
                        </div>
                    </div>

                    <div className="bento-card bg-purple-600/10">
                        <div className="bento-glow" />
                        <div className="bento-inner flex flex-col justify-between h-full">
                            <span className="text-2xl">📞</span>
                            <div>
                                <h4 className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-1">Call Us</h4>
                                <p className="text-lg font-bold text-white">+91 9XXXXXXXXX</p>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-2 bento-card bg-zinc-900/50">
                        <div className="bento-glow" />
                        <div className="bento-inner h-full flex flex-col justify-center">
                            <h4 className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-3">Headquarters</h4>
                            <p className="text-3xl font-bold text-white leading-tight">
                                Bengaluru, Karnataka,<br /> India
                            </p>
                        </div>
                    </div>

                    {/* Social/Status Badge */}
                    <div className="bento-card group flex items-center justify-center">
                        <div className="bento-glow" />
                        <div className="text-center">
                            <div className="flex -space-x-2 justify-center mb-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center text-[10px] font-bold">U{i}</div>
                                ))}
                            </div>
                            <p className="text-xs font-bold text-white">50k+ Active Students</p>
                        </div>
                    </div>

                </div>

                {/* Footer Privacy Note */}
                <div className="flex items-center gap-2 justify-center text-xs text-gray-600 font-bold uppercase tracking-widest">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Privacy Protected
                </div>
            </div>
        </div>
    );
}
