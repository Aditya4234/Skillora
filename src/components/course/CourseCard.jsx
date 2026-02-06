import React from 'react';
import Button from '../ui/Button';

const CourseCard = ({ title, instructor, price, image }) => {
    return (
        <div className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden border border-gray-100 dark:border-white/10 group hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)] transition-all duration-500 hover:-translate-y-2 relative">
            <div className="aspect-video bg-gray-200 dark:bg-gray-800 relative overflow-hidden">
                <div className="absolute inset-0 premium-gradient opacity-10 group-hover:opacity-20 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.586.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                </div>
            </div>
            <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase tracking-wider">Bestseller</span>
                    <div className="flex text-yellow-500 scale-75 origin-left">
                        {[1, 2, 3, 4, 5].map(i => (
                            <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        ))}
                    </div>
                </div>
                <h3 className="text-lg font-bold mb-1 group-hover:text-blue-500 transition-colors line-clamp-1">{title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">By {instructor}</p>
                <div className="flex justify-between items-center border-t border-white/5 pt-4">
                    <span className="text-xl font-bold text-white">${price}</span>
                    <Button variant="ghost" className="text-xs p-0 h-auto hover:bg-transparent hover:text-blue-400">View Details →</Button>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
