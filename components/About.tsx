"use client";

import { useEffect, useRef, useState } from 'react';

export default function About() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const skills = [
        { name: 'C# .NET', icon: '💠', level: 90, color: 'from-purple-500 to-pink-600' },
        { name: 'Python', icon: '🐍', level: 85, color: 'from-yellow-500 to-amber-600' },
        { name: 'Next.js', icon: '⚡', level: 88, color: 'from-gray-500 to-gray-700' },
        { name: 'JavaFX', icon: '☕', level: 80, color: 'from-red-500 to-orange-600' },
        { name: 'TypeScript', icon: '📘', level: 85, color: 'from-blue-500 to-cyan-600' },
        { name: 'SQL', icon: '🗄️', level: 82, color: 'from-blue-600 to-indigo-600' },
        { name: 'Tailwind CSS', icon: '🎨', level: 90, color: 'from-cyan-500 to-blue-600' },
        { name: 'Firebase', icon: '🔥', level: 78, color: 'from-orange-500 to-yellow-600' },
        { name: 'Node.js', icon: '🟢', level: 83, color: 'from-green-500 to-emerald-600' },
        { name: 'Tkinter', icon: '🐍', level: 75, color: 'from-green-600 to-teal-600' },
        { name: 'Custom Tkinter', icon: '🎯', level: 70, color: 'from-teal-500 to-green-600' },
        { name: 'React', icon: '⚛️', level: 87, color: 'from-cyan-400 to-blue-500' }
    ];

    const stats = [
        { number: '15+', label: 'Projects Completed', icon: '💼' },
        { number: '5+', label: 'Technologies', icon: '🛠️' },
        { number: '100%', label: 'Client Satisfaction', icon: '⭐' }
    ];

    return (
        <section id="about" ref={sectionRef} className="py-10 sm:py-16 md:py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-8 left-4 w-24 h-24 sm:w-40 sm:h-40 md:top-20 md:left-10 md:w-64 md:h-64 bg-blue-500/10 rounded-full blur-xl md:blur-3xl animate-float"></div>
                <div className="absolute bottom-8 right-4 w-32 h-32 sm:w-56 sm:h-56 md:bottom-20 md:right-10 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-xl md:blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-1/2 left-1/4 w-28 h-28 sm:w-48 sm:h-48 md:left-1/3 md:w-72 md:h-72 bg-cyan-500/10 rounded-full blur-xl md:blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-8 sm:mb-12 md:mb-16">
                    <div className="inline-flex items-center gap-2 md:gap-3 mb-3 sm:mb-4">
                        <div className="w-3 sm:w-4 md:w-6 h-px bg-blue-400"></div>
                        <span className="text-blue-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">About Me</span>
                        <div className="w-3 sm:w-4 md:w-6 h-px bg-blue-400"></div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 px-2">
                        Crafting <span className="gradient-text">Digital Excellence</span>
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto px-2">
                        Passionate software engineer dedicated to creating innovative solutions that make a difference
                    </p>
                </div>

                {/* Main Content */}
                <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12 items-start">
                    {/* Profile Photo */}
                    <div className="flex justify-center lg:justify-start order-1">
                        <div className="relative group">
                            <div className="relative w-40 h-40 xs:w-48 xs:h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-2xl md:rounded-3xl overflow-hidden border-2 border-blue-400/30 shadow-xl shadow-blue-500/20 group-hover:border-blue-400 group-hover:shadow-blue-500/40 transition-all duration-500">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 mix-blend-overlay"></div>
                                <img
                                    src="/aboutimg.jpeg"
                                    alt="Lasindu Tharumitha - Software Engineer"
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                {/* Shine Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                            </div>

                            {/* Floating Elements */}
                            <div className="absolute -top-2 -right-2 w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25 animate-float">
                                <span className="text-white text-xs sm:text-base md:text-lg">💠</span>
                            </div>
                            <div className="absolute -bottom-2 -left-2 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/25 animate-float" style={{ animationDelay: '2s' }}>
                                <span className="text-white text-xs sm:text-sm">⚡</span>
                            </div>
                        </div>
                    </div>

                    {/* About Text */}
                    <div className="lg:col-span-2 space-y-4 sm:space-y-6 order-2">
                        <div className={`glass-card p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl md:rounded-3xl transition-all duration-700 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex items-center gap-2 md:gap-3 mb-3 sm:mb-4 md:mb-6">
                                <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full animate-pulse"></div>
                                <h3 className="text-lg sm:text-xl md:text-2xl font-bold gradient-text">My Journey</h3>
                            </div>

                            <div className="space-y-2.5 sm:space-y-3 md:space-y-4 text-gray-300 leading-relaxed text-sm sm:text-base">
                                <p className="flex items-start gap-2 md:gap-3">
                                    <span className="text-blue-400 mt-1 flex-shrink-0 text-xs sm:text-base">▸</span>
                                    <span>I&apos;m <span className="text-white font-semibold">Lasindu Tharumitha</span>, an enthusiastic software engineering undergraduate with a strong foundation in software development principles and practical experience across various cutting-edge technologies.</span>
                                </p>
                                <p className="flex items-start gap-2 md:gap-3">
                                    <span className="text-blue-400 mt-1 flex-shrink-0 text-xs sm:text-base">▸</span>
                                    <span>Holding an <span className="text-green-400 font-semibold">HND in Software Engineering</span> and currently pursuing my undergraduate degree, I&apos;m constantly expanding my knowledge in the ever-evolving field of technology.</span>
                                </p>
                                <p className="flex items-start gap-2 md:gap-3">
                                    <span className="text-blue-400 mt-1 flex-shrink-0 text-xs sm:text-base">▸</span>
                                    <span>Passionate about creating <span className="text-purple-400 font-semibold">scalable solutions</span> and <span className="text-cyan-400 font-semibold">user-centric applications</span> that solve real-world problems.</span>
                                </p>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 mt-4 sm:mt-6 md:mt-8">
                                {stats.map((stat, index) => (
                                    <div
                                        key={stat.label}
                                        className="text-center p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl md:rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-105"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <div className="text-base sm:text-xl md:text-2xl font-bold text-white mb-0.5 sm:mb-1">{stat.number}</div>
                                        <div className="text-gray-400 text-xs sm:text-sm leading-tight">{stat.label}</div>
                                        <div className="text-yellow-400 mt-0.5 sm:mt-1 text-xs sm:text-sm">{stat.icon}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Education & Focus Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                            <div className={`glass-card p-3.5 sm:p-4 md:p-6 rounded-xl md:rounded-2xl border-l-4 border-blue-400 transition-all duration-700 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '200ms' }}>
                                <div className="flex items-center gap-2 md:gap-3 mb-2.5 sm:mb-3 md:mb-4">
                                    <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-blue-500/20 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span className="text-blue-400 text-sm sm:text-base md:text-lg">🎓</span>
                                    </div>
                                    <h4 className="text-base sm:text-lg md:text-xl font-semibold text-white">Education</h4>
                                </div>
                                <div className="space-y-1 md:space-y-2">
                                    <p className="text-gray-300 font-medium text-xs sm:text-sm md:text-base leading-snug">Undergraduate in Software Engineering</p>
                                    <p className="text-green-400 text-xs sm:text-sm">HND in Software Engineering</p>
                                    <p className="text-gray-400 text-xs sm:text-sm">Pearson BTEC Certified</p>
                                </div>
                            </div>

                            <div className={`glass-card p-3.5 sm:p-4 md:p-6 rounded-xl md:rounded-2xl border-l-4 border-purple-400 transition-all duration-700 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '400ms' }}>
                                <div className="flex items-center gap-2 md:gap-3 mb-2.5 sm:mb-3 md:mb-4">
                                    <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-purple-500/20 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span className="text-purple-400 text-sm sm:text-base md:text-lg">🎯</span>
                                    </div>
                                    <h4 className="text-base sm:text-lg md:text-xl font-semibold text-white">Focus Areas</h4>
                                </div>
                                <div className="space-y-1 md:space-y-2">
                                    <p className="text-gray-300 font-medium text-xs sm:text-sm md:text-base">Full-stack Development</p>
                                    <p className="text-gray-300 font-medium text-xs sm:text-sm md:text-base">Software Architecture</p>
                                    <p className="text-gray-400 text-xs sm:text-sm">Cloud Solutions & Scalable Systems</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="max-w-6xl mx-auto mt-10 sm:mt-16 md:mt-20">
                    <div className="text-center mb-6 sm:mb-8 md:mb-12">
                        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 md:mb-4">
                            Technical <span className="gradient-text">Expertise</span>
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm md:text-base max-w-2xl mx-auto px-2">
                            Mastering modern technologies to build robust and scalable applications
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                        {skills.map((skill, index) => (
                            <div
                                key={skill.name}
                                className={`glass-card p-3.5 sm:p-4 md:p-6 rounded-xl md:rounded-2xl border border-gray-700 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-105 group ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className="flex items-center justify-between mb-2.5 sm:mb-3 md:mb-4">
                                    <div className="flex items-center gap-2 md:gap-3">
                                        <span className="text-lg sm:text-xl md:text-2xl">{skill.icon}</span>
                                        <span className="text-white font-semibold text-xs sm:text-sm md:text-base">{skill.name}</span>
                                    </div>
                                    <span className="text-gray-400 text-xs md:text-sm font-medium">{skill.level}%</span>
                                </div>

                                {/* Animated Progress Bar */}
                                <div className="w-full bg-gray-700 rounded-full h-1.5 md:h-2 overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                                        style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                                    ></div>
                                </div>

                                {/* Skill Level Indicator */}
                                <div className="flex justify-between text-xs text-gray-400 mt-1 md:mt-2">
                                    <span>Beginner</span>
                                    <span>Expert</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Call to Action */}
                    <div className={`text-center mt-8 sm:mt-10 md:mt-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '600ms' }}>
                        <p className="text-gray-400 text-xs sm:text-sm md:text-base mb-3 sm:mb-4 md:mb-6 px-2">
                            Ready to bring your ideas to life with cutting-edge technology?
                        </p>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-5 py-2.5 sm:px-6 sm:py-2.5 md:px-8 md:py-3 rounded-lg md:rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 text-xs sm:text-sm md:text-base"
                        >
                            <span>Let&apos;s Connect</span>
                            <svg className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .gradient-text {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                }

                .glass-card {
                    background: rgba(31, 41, 55, 0.5);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(75, 85, 99, 0.3);
                }

                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-20px);
                    }
                }

                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }

                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .animate-fade-in-up {
                    animation: fade-in-up 0.6s ease-out forwards;
                }
            `}</style>
        </section>
    );
}