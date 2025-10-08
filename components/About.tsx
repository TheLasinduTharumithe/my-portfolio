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
            { threshold: 0.3 }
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
        <section id="about" ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
            </div>

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="w-6 h-px bg-blue-400"></div>
                        <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">About Me</span>
                        <div className="w-6 h-px bg-blue-400"></div>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Crafting <span className="gradient-text">Digital Excellence</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Passionate software engineer dedicated to creating innovative solutions that make a difference
                    </p>
                </div>

                {/* Main Content */}
                <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-12 items-start">
                    {/* Profile Photo */}
                    <div className="flex justify-center lg:justify-start">
                        <div className="relative group">
                            <div className="relative w-64 h-64 rounded-3xl overflow-hidden border-2 border-blue-400/30 shadow-2xl shadow-blue-500/20 group-hover:border-blue-400 group-hover:shadow-blue-500/40 transition-all duration-500">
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
                            <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/25 animate-float">
                                <span className="text-white text-lg">💠</span>
                            </div>
                            <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg shadow-yellow-500/25 animate-float" style={{ animationDelay: '2s' }}>
                                <span className="text-white text-sm">⚡</span>
                            </div>
                        </div>
                    </div>

                    {/* About Text */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className={`glass-card p-8 rounded-3xl transition-all duration-700 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                                <h3 className="text-2xl font-bold gradient-text">My Journey</h3>
                            </div>

                            <div className="space-y-4 text-gray-300 leading-relaxed">
                                <p className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1">▸</span>
                                    I&apos;m <span className="text-white font-semibold">Lasindu Tharumitha</span>, an enthusiastic software engineering undergraduate with a strong foundation in software development principles and practical experience across various cutting-edge technologies.
                                </p>
                                <p className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1">▸</span>
                                    Holding an <span className="text-green-400 font-semibold">HND in Software Engineering</span> and currently pursuing my undergraduate degree, I&apos;m constantly expanding my knowledge in the ever-evolving field of technology.
                                </p>
                                <p className="flex items-start gap-3">
                                    <span className="text-blue-400 mt-1">▸</span>
                                    Passionate about creating <span className="text-purple-400 font-semibold">scalable solutions</span> and <span className="text-cyan-400 font-semibold">user-centric applications</span> that solve real-world problems.
                                </p>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                                {stats.map((stat, index) => (
                                    <div
                                        key={stat.label}
                                        className="text-center p-4 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-105"
                                        style={{ animationDelay: `${index * 100}ms` }}
                                    >
                                        <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                                        <div className="text-gray-400 text-sm">{stat.label}</div>
                                        <div className="text-yellow-400 mt-1">{stat.icon}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Education & Focus Cards */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className={`glass-card p-6 rounded-2xl border-l-4 border-blue-400 transition-all duration-700 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '200ms' }}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                                        <span className="text-blue-400 text-lg">🎓</span>
                                    </div>
                                    <h4 className="text-xl font-semibold text-white">Education</h4>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-gray-300 font-medium">Undergraduate in Software Engineering</p>
                                    <p className="text-green-400 text-sm">HND in Software Engineering</p>
                                    <p className="text-gray-400 text-sm">Pearson BTEC Certified</p>
                                </div>
                            </div>

                            <div className={`glass-card p-6 rounded-2xl border-l-4 border-purple-400 transition-all duration-700 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '400ms' }}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
                                        <span className="text-purple-400 text-lg">🎯</span>
                                    </div>
                                    <h4 className="text-xl font-semibold text-white">Focus Areas</h4>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-gray-300 font-medium">Full-stack Development</p>
                                    <p className="text-gray-300 font-medium">Software Architecture</p>
                                    <p className="text-gray-400 text-sm">Cloud Solutions & Scalable Systems</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="max-w-6xl mx-auto mt-20">
                    <div className="text-center mb-12">
                        <h3 className="text-3xl font-bold mb-4">
                            Technical <span className="gradient-text">Expertise</span>
                        </h3>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Mastering modern technologies to build robust and scalable applications
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {skills.map((skill, index) => (
                            <div
                                key={skill.name}
                                className={`glass-card p-6 rounded-2xl border border-gray-700 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-105 group ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">{skill.icon}</span>
                                        <span className="text-white font-semibold">{skill.name}</span>
                                    </div>
                                    <span className="text-gray-400 text-sm font-medium">{skill.level}%</span>
                                </div>

                                {/* Animated Progress Bar */}
                                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out ${isVisible ? 'w-full' : 'w-0'}`}
                                        style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                                    ></div>
                                </div>

                                {/* Skill Level Indicator */}
                                <div className="flex justify-between text-xs text-gray-400 mt-2">
                                    <span>Beginner</span>
                                    <span>Expert</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Call to Action */}
                    <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '800ms' }}>
                        <p className="text-gray-400 mb-6">
                            Ready to bring your ideas to life with cutting-edge technology?
                        </p>
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                        >
                            <span>Let&apos;s Connect</span>
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}