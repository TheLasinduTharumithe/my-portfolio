"use client";

import { useEffect, useState } from 'react';

export default function Hero() {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);

    const fullText = "Lasindu Tharumitha";
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 2000;

    const downloadCV = () => {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Lasindu_Tharumitha_CV.pdf';
        link.click();
    };

    useEffect(() => {
        const handleTyping = () => {
            if (isDeleting) {
                setDisplayText(fullText.substring(0, currentIndex - 1));
                setCurrentIndex(currentIndex - 1);
            } else {
                setDisplayText(fullText.substring(0, currentIndex + 1));
                setCurrentIndex(currentIndex + 1);
            }

            if (!isDeleting && currentIndex === fullText.length) {
                setTimeout(() => setIsDeleting(true), pauseTime);
            } else if (isDeleting && currentIndex === 0) {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);
        return () => clearTimeout(timer);
    }, [currentIndex, isDeleting, loopNum, fullText]);

    return (
        <section id="home" className="min-h-screen flex items-center pt-16 md:pt-20 relative overflow-hidden">
            {/* Animated Background Elements - Reduced on mobile */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-4 w-48 h-48 md:top-1/4 md:left-1/4 md:w-72 md:h-72 bg-blue-500/10 rounded-full blur-2xl md:blur-3xl animate-float"></div>
                <div className="absolute bottom-1/4 right-4 w-56 h-56 md:bottom-1/4 md:right-1/4 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-2xl md:blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-1/2 right-8 w-40 h-40 md:right-1/3 md:w-64 md:h-64 bg-cyan-500/10 rounded-full blur-2xl md:blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                    {/* Text Content */}
                    <div className="text-center md:text-left animate-fade-in-up order-2 md:order-1">
                        {/* Animated Badge */}
                        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1.5 md:px-4 md:py-2 mb-6 md:mb-8 animate-pulse-glow">
                            <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-blue-300 text-xs md:text-sm font-medium">Available for new opportunities</span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-7xl font-bold mb-4 md:mb-6 leading-tight">
                            <span className="block text-gray-300 text-lg sm:text-xl md:text-2xl lg:text-3xl">Hi, I&apos;m</span>
                            <span className="gradient-text typewriter-text relative text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                                {displayText}
                                <span className="typewriter-cursor">|</span>
                            </span>
                        </h1>

                        <div className="flex items-center justify-center md:justify-start gap-2 md:gap-3 mb-4 md:mb-6 flex-wrap">
                            <div className="flex items-center gap-1 md:gap-2 text-yellow-400">
                                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                </svg>
                                <span className="text-gray-300 font-medium text-sm md:text-base">Software Engineer</span>
                            </div>
                            <div className="w-1 h-1 bg-gray-600 rounded-full hidden sm:block"></div>
                            <div className="flex items-center gap-1 md:gap-2 text-green-400">
                                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z"/>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l9 5M12 14v8m0-8l-9 5m9-5v8"/>
                                </svg>
                                <span className="text-gray-300 font-medium text-sm md:text-base">Undergraduate</span>
                            </div>
                        </div>

                        <p className="text-base md:text-lg lg:text-xl text-gray-400 mb-6 md:mb-8 max-w-2xl leading-relaxed text-sm md:text-base px-2 sm:px-0">
                            Passionate about creating <span className="text-blue-400 font-semibold">innovative software solutions</span> using modern technologies like <span className="text-green-400">C# .NET</span>, <span className="text-yellow-400">Python</span>, <span className="text-cyan-400">Next.js</span>, and <span className="text-purple-400">JavaFX</span>.
                        </p>

                        {/* Tech Stack Icons */}
                        <div className="flex flex-wrap gap-2 md:gap-4 mb-6 md:mb-8 justify-center md:justify-start">
                            {[
                                { icon: "💠", name: ".NET", color: "text-purple-400" },
                                { icon: "🐍", name: "Python", color: "text-yellow-400" },
                                { icon: "⚡", name: "Next.js", color: "text-gray-300" },
                                { icon: "☕", name: "JavaFX", color: "text-red-400" },
                                { icon: "📱", name: "React", color: "text-cyan-400" },
                                { icon: "🎨", name: "TypeScript", color: "text-blue-400" }
                            ].map((tech, index) => (
                                <div
                                    key={tech.name}
                                    className="flex items-center gap-1 md:gap-2 bg-gray-800/50 backdrop-blur-sm px-2 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg border border-gray-700 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-105"
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <span className="text-sm md:text-lg">{tech.icon}</span>
                                    <span className={`text-xs md:text-sm font-medium ${tech.color}`}>{tech.name}</span>
                                </div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start">
                            <button
                                onClick={downloadCV}
                                className="group btn-primary flex items-center justify-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 rounded-lg md:rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 text-sm md:text-base"
                            >
                                <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                Download CV
                                <svg className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>

                            <a
                                href="#projects"
                                className="group border-2 border-blue-400/30 text-blue-400 hover:bg-blue-400/10 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/25 px-6 py-3 md:px-8 md:py-4 rounded-lg md:rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 md:gap-3 hover:transform hover:scale-105 text-sm md:text-base"
                            >
                                <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                                View My Work
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-3 md:gap-4 mt-6 md:mt-8 justify-center md:justify-start">
                            {[
                                {
                                    icon: <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>,
                                    label: "GitHub",
                                    href: "https://github.com/TheLasinduTharumithe"
                                },
                                {
                                    icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>,
                                    label: "LinkedIn",
                                    href: "https://www.linkedin.com/in/lasindu-tharumitha-270337386/"
                                },
                                {
                                    icon: <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723 10.016 10.016 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63a9.936 9.936 0 002.46-2.548l-.047-.02z"/>,
                                    label: "Twitter",
                                    href: "#"
                                }
                            ].map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 md:p-3 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg md:rounded-xl text-gray-400 hover:text-blue-400 hover:border-blue-400/50 hover:bg-blue-400/10 transition-all duration-300 hover:transform hover:scale-110"
                                    aria-label={social.label}
                                >
                                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                                        {social.icon}
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Profile Photo */}
                    <div className="flex justify-center md:justify-end order-1 md:order-2 mb-8 md:mb-0">
                        <div className="relative group">
                            {/* Main Profile Photo Container */}
                            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-4 border-blue-400/50 shadow-2xl shadow-blue-500/20 group-hover:border-blue-400 group-hover:shadow-blue-500/40 transition-all duration-500 group-hover:transform group-hover:scale-105">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 mix-blend-overlay"></div>
                                <img
                                    src="/Lasindu.jpeg"
                                    alt="Lasindu Tharumitha - Software Engineer"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />

                                {/* Shine Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                            </div>

                            {/* Floating Tech Icons - Hidden on small mobile */}
                            <div className="absolute -top-1 -right-1 w-8 h-8 sm:-top-2 sm:-right-2 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/25 animate-float hidden sm:flex">
                                <span className="text-white font-bold text-xs sm:text-sm">⚡</span>
                            </div>
                            <div className="absolute -bottom-1 -left-1 w-6 h-6 sm:-bottom-2 sm:-left-2 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/25 animate-float hidden sm:flex" style={{ animationDelay: '1.5s' }}>
                                <span className="text-white font-bold text-xs">🚀</span>
                            </div>
                            <div className="absolute top-1/2 -right-2 w-5 h-5 sm:-right-3 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/25 animate-float hidden sm:flex" style={{ animationDelay: '3s' }}>
                                <span className="text-white font-bold text-xs">💠</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div
                    className="flex flex-col items-center gap-1 md:gap-2 text-gray-500 hover:text-blue-400 transition-colors cursor-pointer"
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    <span className="text-xs md:text-sm font-medium">Scroll Down</span>
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </div>
        </section>
    );
}