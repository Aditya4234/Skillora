"use client";

import { useAuth } from '../../context/AuthContext';
import ProtectedRoute from '../../components/common/ProtectedRoute';
import CourseCard from '../../components/course/CourseCard';

export default function DashboardPage() {
    const { user } = useAuth();

    // Mock enrolled courses data
    const enrolledCourses = [
        { id: 1, title: "Modern Web Development", instructor: "Sarah Johnson", price: 49.99, progress: 65 },
        { id: 3, title: "UI/UX Design Masterclass", instructor: "Emma Davis", price: 59.99, progress: 20 },
    ];

    return (
        <ProtectedRoute>
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
                        <p className="text-gray-500">You have {enrolledCourses.length} active courses.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="glass p-4 rounded-2xl flex flex-col min-w-[120px]">
                            <span className="text-xs text-gray-500 uppercase tracking-wider">Credits</span>
                            <span className="text-2xl font-bold">450</span>
                        </div>
                        <div className="glass p-4 rounded-2xl flex flex-col min-w-[120px]">
                            <span className="text-xs text-gray-500 uppercase tracking-wider">Completed</span>
                            <span className="text-2xl font-bold">4</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <h2 className="text-xl font-bold border-b border-white/10 pb-4">My Learning</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {enrolledCourses.map(course => (
                                <div key={course.id} className="relative group">
                                    <CourseCard {...course} />
                                    <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full text-xs font-bold text-blue-500">
                                        {course.progress}% Complete
                                    </div>
                                    <div className="mt-2 h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full premium-gradient transition-all duration-1000"
                                            style={{ width: `${course.progress}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="space-y-8">
                        <h2 className="text-xl font-bold border-b border-white/10 pb-4">Activity</h2>
                        <div className="glass rounded-3xl p-6 space-y-6">
                            {[1, 2, 3].map((_, i) => (
                                <div key={i} className="flex gap-4 items-center">
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                    <div>
                                        <p className="text-sm font-medium text-white">Completed Lesson {i + 1}</p>
                                        <p className="text-xs text-gray-500">2 hours ago</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
