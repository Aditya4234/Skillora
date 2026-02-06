import Link from 'next/link';
import Button from '../components/ui/Button';
import CourseCard from '../components/course/CourseCard';

export default function Home() {
    const featuredCourses = [
        { id: 1, title: "Modern Web Development", instructor: "Sarah Johnson", price: 49.99 },
        { id: 2, title: "Advanced Data Science", instructor: "Michael Chen", price: 79.99 },
        { id: 3, title: "UI/UX Design Masterclass", instructor: "Emma Davis", price: 59.99 },
    ];

    return (
        <div className="relative isolate pt-12">
            {/* Hero Section - Bento Style */}
            <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Main Hero Tile */}
                    <div className="lg:col-span-8 bento-card group flex flex-col justify-center min-h-[460px] relative overflow-hidden">
                        <div className="bento-glow" />
                        <div className="bento-inner">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 glass text-[10px] font-black tracking-widest text-blue-400 mb-8 uppercase">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                                Skillora Platform v2.0
                            </div>
                            <h1 className="text-5xl font-black tracking-tighter sm:text-8xl mb-8 leading-[0.85] text-white">
                                Master Skills <br />
                                <span className="text-blue-500">That Matter.</span>
                            </h1>
                            <p className="max-w-xl text-lg leading-relaxed text-gray-400 mb-10 font-medium">
                                Access world-class education from industry experts. Master the tools and technologies that power the modern digital world.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/courses">
                                    <Button variant="gradient" className="px-10 py-5 font-bold rounded-2xl shadow-xl shadow-blue-600/20">Start Learning</Button>
                                </Link>
                                <Link href="/contact">
                                    <Button variant="outline" className="px-10 py-5 font-bold rounded-2xl border-white/10 hover:bg-white/5">Get in Touch</Button>
                                </Link>
                            </div>
                        </div>
                        {/* Decorative background element for tile */}
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
                    </div>

                    {/* Stats Tile */}
                    <div className="lg:col-span-4 bento-card bg-blue-600/5 flex flex-col justify-center text-center group">
                        <div className="bento-glow" />
                        <div className="bento-inner space-y-4">
                            <div className="text-6xl mb-6 animate-float">🚀</div>
                            <h3 className="text-5xl font-black text-white tracking-tighter">50k+</h3>
                            <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Active Students Globally</p>
                            <div className="pt-8 flex justify-center -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full border-4 border-[#171c26] bg-zinc-800 flex items-center justify-center text-[10px] font-bold">U{i}</div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Secondary Hero Tiles */}
                    <div className="lg:col-span-4 bento-card bg-purple-600/5 group">
                        <div className="bento-glow" />
                        <div className="bento-inner h-full flex flex-col justify-between">
                            <h3 className="text-xl font-bold text-white tracking-tight">Expert Instructors</h3>
                            <p className="text-sm text-gray-400 font-medium">Learn from the best in the industry.</p>
                        </div>
                    </div>

                    <div className="lg:col-span-8 bento-card bg-zinc-900/40 relative overflow-hidden group">
                        <div className="bento-glow" />
                        <div className="bento-inner flex items-center justify-between h-full">
                            <div>
                                <h3 className="text-2xl font-black text-white tracking-tighter mb-2">New: AI Mastery Path</h3>
                                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Available Now</p>
                            </div>
                            <Button variant="outline" className="rounded-xl border-white/10 bg-white/5 font-bold">Explore</Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Courses - Bento Grid Styling */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
                        <div>
                            <h2 className="text-4xl font-black tracking-tighter mb-2 text-white">Curated Paths</h2>
                            <p className="text-gray-500 font-semibold tracking-tight">Handpicked courses to accelerate your professional growth.</p>
                        </div>
                        <Link href="/courses" className="text-blue-500 font-black hover:underline text-xs uppercase tracking-[0.2em]">View Full Catalog</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredCourses.map(course => (
                            <div key={course.id} className="bento-card group h-full">
                                <div className="bento-glow" />
                                <div className="bento-inner h-full flex flex-col">
                                    <CourseCard {...course} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Badges - Clean Minimalist */}
            <section className="py-12 border-t border-white/5 mt-12">
                <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
                    {['TECHSTAR', 'FUTURECORE', 'EDUPLUS', 'NEXUS', 'QUANTUM'].map(brand => (
                        <span key={brand} className="text-xl font-black italic tracking-tighter">{brand}</span>
                    ))}
                </div>
            </section>
        </div>
    );
}
