import React from 'react';

const Button = ({ children, onClick, type = "button", variant = "primary", className = "" }) => {
    const baseStyles = "px-6 py-2.5 rounded-lg font-medium transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg";

    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/25",
        secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
        outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50",
        ghost: "text-blue-600 hover:bg-blue-50",
        gradient: "premium-gradient text-white hover:opacity-90 shadow-purple-500/20"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;
