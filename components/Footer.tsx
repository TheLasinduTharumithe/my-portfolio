"use client";

import { useEffect, useState } from 'react';

export default function Footer() {
    const [isVisible, setIsVisible] = useState(false);
    const currentYear = new Date().getFullYear();

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const technologies = [
        { name: "C# .NET", icon: "💠" },
        { name: "Python", icon: "🐍" },
        { name: "Next.js", icon: "⚡" },
        { name: "JavaFX", icon: "☕" },
        { name: "TypeScript", icon: "📘" },
        { name: "React", icon: "⚛️" }
    ];

    const quickLinks = [
        { name: "Home", href: "#home", icon: "🏠" },
        { name: "About", href: "#about", icon: "👨‍💻" },
        { name: "Projects", href: "#projects", icon: "🚀" },
        { name: "Qualifications", href: "#qualifications", icon: "🎓" },
        { name: "Contact", href: "#contact", icon: "📧" }
    ];

    const socialLinks = [
        {
            name: "GitHub",
            url: "https://github.com/TheLasinduTharumithe",
            icon: (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
            ),
            color: "hover:from-gray-700 hover:to-gray-800"
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/lasindu-tharumitha-270337386/",
            icon: (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
            ),
            color: "hover:from-blue-600 hover:to-blue-700"
        },
        {
            name: "Twitter",
            url: "#",
            icon: (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
            ),
            color: "hover:from-cyan-500 hover:to-blue-500"
        },
        {
            name: "Email",
            url: "mailto:ThelasinduTharumitha@gmail.com",
            icon: (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            color: "hover:from-red-500 hover:to-pink-600"
        }
    ];

    return (
        <footer className="bg-gradient-to-br from-gray-900 to-gray-800 border-t border-gray-700/50 relative overflow-hidden">
            {/* Animated Background - Reduced on mobile */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute bottom-4 left-4 w-32 h-32 md:bottom-10 md:left-10 md:w-64 md:h-64 bg-blue-500/5 rounded-full blur-2xl md:blur-3xl animate-float"></div>
                <div className="absolute bottom-6 right-4 w-24 h-24 md:bottom-20 md:right-20 md:w-48 md:h-48 bg-purple-500/5 rounded-full blur-2xl md:blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">
                    {/* Brand Section */}
                    <div className="md:col-span-2">
                        <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                                <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg md:rounded-xl flex items-center justify-center">
                                    <span className="text-white font-bold text-sm md:text-lg">LT</span>
                                </div>
                                <h3 className="text-xl md:text-2xl font-bold gradient-text">Lasindu Tharumitha</h3>
                            </div>
                            <p className="text-gray-400 mb-4 md:mb-6 max-w-md leading-relaxed text-sm md:text-base">
                                Passionate Software Engineer & Undergraduate Student crafting innovative digital solutions
                                with modern technologies. Turning complex problems into elegant, user-friendly applications.
                            </p>

                            {/* Social Links */}
                            <div className="flex gap-2 md:gap-3">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`group relative p-2 md:p-3 rounded-lg md:rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 text-gray-400 hover:text-white transition-all duration-300 hover:transform hover:scale-110 ${social.color}`}
                                        style={{ animationDelay: `${index * 50}ms` }}
                                        aria-label={social.name}
                                    >
                                        {social.icon}
                                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap hidden md:block">
                                            {social.name}
                                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '150ms' }}>
                        <h4 className="text-base md:text-lg font-semibold text-white mb-4 md:mb-6 flex items-center gap-2">
                            <span className="text-blue-400 text-sm md:text-base">🔗</span>
                            Quick Navigation
                        </h4>
                        <ul className="space-y-2 md:space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="group flex items-center gap-2 md:gap-3 text-gray-400 hover:text-blue-400 transition-all duration-300 hover:transform hover:translate-x-1 md:hover:translate-x-2 text-sm md:text-base"
                                    >
                                        <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">▸</span>
                                        <span className="text-base md:text-lg">{link.icon}</span>
                                        <span>{link.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Technologies */}
                    <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '300ms' }}>
                        <h4 className="text-base md:text-lg font-semibold text-white mb-4 md:mb-6 flex items-center gap-2">
                            <span className="text-green-400 text-sm md:text-base">🛠️</span>
                            Tech Stack
                        </h4>
                        <div className="grid grid-cols-2 gap-2 md:gap-3">
                            {technologies.map((tech, index) => (
                                <div
                                    key={tech.name}
                                    className="flex items-center gap-1 md:gap-2 bg-gray-800/50 backdrop-blur-sm px-2 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg border border-gray-700 hover:border-blue-400/50 transition-all duration-300 group hover:transform hover:scale-105"
                                >
                                    <span className="text-xs md:text-sm group-hover:animate-bounce">{tech.icon}</span>
                                    <span className="text-gray-400 text-xs md:text-sm font-medium group-hover:text-white transition-colors truncate">
                                        {tech.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats Bar */}
                <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '450ms' }}>
                    {[
                        { number: "15+", label: "Projects", icon: "💼" },
                        { number: "8+", label: "Certifications", icon: "🏆" },
                        { number: "100%", label: "Client Focus", icon: "⭐" }
                    ].map((stat, index) => (
                        <div
                            key={stat.label}
                            className="text-center p-3 md:p-4 rounded-xl md:rounded-2xl bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 hover:border-blue-400/30 transition-all duration-300 hover:transform hover:scale-105"
                        >
                            <div className="text-lg md:text-2xl mb-1">{stat.icon}</div>
                            <div className="text-lg md:text-xl font-bold text-white mb-1">{stat.number}</div>
                            <div className="text-gray-400 text-xs">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className={`border-t border-gray-700/50 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '600ms' }}>
                    <div className="text-center md:text-left">
                        <p className="text-gray-400 text-sm md:text-base flex items-center gap-1 md:gap-2 justify-center md:justify-start flex-wrap">
                            <span>© {currentYear} Lasindu Tharumitha.</span>
                            <span className="hidden sm:inline">All rights reserved.</span>
                            <span className="text-red-400 animate-pulse">❤️</span>
                        </p>
                    </div>
                    <div className="text-center md:text-right">
                        <p className="text-gray-400 text-xs md:text-sm flex items-center gap-1 md:gap-2 justify-center md:justify-start flex-wrap">
                            <span>Built with</span>
                            <span className="text-blue-400 font-semibold">Next.js</span>
                            <span className="text-cyan-400 font-semibold">TypeScript</span>
                            <span className="text-purple-400 font-semibold hidden sm:inline">Tailwind CSS</span>
                        </p>
                    </div>
                </div>

                {/* Back to Top Button */}
                <div className={`text-center mt-6 md:mt-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '750ms' }}>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="inline-flex items-center gap-1 md:gap-2 text-gray-400 hover:text-blue-400 transition-all duration-300 hover:transform hover:scale-105 group text-sm md:text-base"
                    >
                        <span>Back to Top</span>
                        <svg className="w-3 h-3 md:w-4 md:h-4 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                    </button>
                </div>
            </div>
        </footer>
    );
}