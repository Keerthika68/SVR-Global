import React from 'react';
 
const Button = ({ text, size = 'medium', loading = false, disabled = false, onClick,className='' }) => {
    const sizeClasses = {
        small: 'px-3 py-1 text-sm',
        medium: 'px-5 py-3 text-base',
        large: 'px-6 py-3 text-lg',
    };
 
    return (
        <button
            onClick={onClick}
            className={`flex items-center justify-center rounded-md !text-black font-semibold transition-all duration-300 ease-in-out cursor-pointer disabled:opacity-50 ${sizeClasses[size]}${className}`}
            disabled={loading || disabled}
        >
            {loading ? (
                <svg
                    className="animate-spin h-5 w-5 mr-2 !text-black"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    ></circle>
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8h8a8 8 0 01-8 8v-8H4z"
                    ></path>
                </svg>
            ) : null}
            <span>{text}</span>
        </button>
    );
};
 
export default Button;
 