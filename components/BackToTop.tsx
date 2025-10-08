"use client";

import { useState, useEffect } from 'react';

export default function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }

            // Calculate scroll progress
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrollTop = window.pageYOffset;
            const progress = (scrollTop / documentHeight) * 100;
            setScrollProgress(Math.min(progress, 100));
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <>
            {/* Progress Ring */}
            <div className={`fixed bottom-8 right-8 w-14 h-14 z-40 transition-all duration-500 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-50 pointer-events-none'
            }`}>
                {/* Background Circle */}
                <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-md rounded-full border border-gray-700/50 shadow-2xl shadow-black/30"></div>

                {/* Progress Circle */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    {/* Background Circle */}
                    <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="2"
                    />
                    {/* Progress Circle */}
                    <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#progressGradient)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 45}`}
                        strokeDashoffset={`${2 * Math.PI * 45 * (1 - scrollProgress / 100)}`}
                        className="transition-all duration-150 ease-out"
                    />
                    <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="50%" stopColor="#8b5cf6" />
                            <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Main Button */}
                <button
                    onClick={scrollToTop}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className={`absolute inset-2 flex items-center justify-center rounded-full transition-all duration-300 group ${
                        isHovered
                            ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl shadow-blue-500/40 transform scale-110'
                            : 'bg-gradient-to-br from-gray-800 to-gray-900 shadow-lg shadow-black/30'
                    }`}
                    aria-label="Back to top"
                >
                    {/* Animated Arrow Icon */}
                    <div className="relative">
                        <svg
                            className={`w-5 h-5 text-white transition-all duration-300 ${
                                isHovered ? 'transform -translate-y-0.5' : ''
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 10l7-7m0 0l7 7m-7-7v18"
                            />
                        </svg>

                        {/* Pulse effect on hover */}
                        {isHovered && (
                            <>
                                <div className="absolute inset-0 w-5 h-5 bg-white rounded-full animate-ping opacity-20"></div>
                                <div className="absolute inset-0 w-5 h-5 bg-white rounded-full animate-pulse opacity-10"></div>
                            </>
                        )}
                    </div>

                    {/* Tooltip */}
                    <div className={`absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-2 px-3 rounded-lg shadow-2xl transition-all duration-300 ${
                        isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
                    }`}>
                        <div className="relative">
                            Back to Top
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                        </div>
                    </div>

                    {/* Progress Text (shown on hover) */}
                    <div className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-semibold transition-all duration-300 ${
                        isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
                    }`}>
                        {Math.round(scrollProgress)}%
                    </div>
                </button>

                {/* Floating particles effect */}
                <div className="absolute inset-0 overflow-hidden rounded-full">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className={`absolute w-1 h-1 bg-blue-400 rounded-full ${
                                isHovered ? 'animate-float' : 'opacity-0'
                            }`}
                            style={{
                                left: `${20 + i * 30}%`,
                                animationDelay: `${i * 0.5}s`,
                                animationDuration: '3s'
                            }}
                        ></div>
                    ))}
                </div>
            </div>

            {/* Scroll Progress Bar (Alternative) */}
            <div className={`fixed top-0 left-0 w-full h-1 bg-gray-800/50 z-50 transition-opacity duration-500 ${
                isVisible ? 'opacity-100' : 'opacity-0'
            }`}>
                <div
                    className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 transition-all duration-150 ease-out"
                    style={{ width: `${scrollProgress}%` }}
                ></div>
            </div>

            {/* Style for floating animation */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px) translateX(0px);
                        opacity: 1;
                    }
                    33% {
                        transform: translateY(-10px) translateX(5px);
                        opacity: 0.8;
                    }
                    66% {
                        transform: translateY(5px) translateX(-5px);
                        opacity: 0.6;
                    }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>
        </>
    );
}