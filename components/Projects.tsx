"use client";

import { useState, useEffect, useRef } from 'react';
import { Project } from '../types';

const projects: Project[] = [
    {
        id: 1,
        title: "Espace Solution Project",
        description: "A comprehensive espace solution built with C# .NET and SQL Server, featuring user management, inventory control, and reporting modules.",
        technologies: ["C#", ".NET", "SQL Server", "Entity Framework", "ASP.NET MVC"],
        category: "C# .NET",
        githubUrl: "https://github.com/TheLasinduTharumithe/Espace-Solution.git",
        liveUrl: "#"
    },
    {
        id: 2,
        title: "Grifindo Toys Leave Management System",
        description: "A comprehensive Toys Leave Management System solution built with C# .NET and SQL Server, featuring user management, inventory control, and reporting modules.",
        technologies: ["C#", ".NET", "SQL Server", "Entity Framework", "ASP.NET MVC"],
        category: "C# .NET",
        githubUrl: "https://github.com/TheLasinduTharumithe/Grifindo-Toys-Leave-Management-System.git",
        liveUrl: "#"
    },
    {
        id: 3,
        title: "Sampath Foodcity Data Analysis Platform",
        description: "Python-based data analysis platform for processing and visualizing large datasets with machine learning capabilities.",
        technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "ttkbootstrap", "Scikit-learn"],
        category: "Python",
        githubUrl: "https://github.com/TheLasinduTharumithe/Sampath_Foodcity_Prediction.git",
        liveUrl: "#"
    },
    {
        id: 4,
        title: "My Portfolio",
        description: "Modern portfolio website built with Next.js featuring server-side rendering, responsive design, and modern UI/UX.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
        category: "Next.js",
        githubUrl: "https://github.com/TheLasinduTharumithe/my-portfolio.git", // Added GitHub URL
        liveUrl: "#"
    },
    {
        id: 5,
        title: "Chatnix",
        description: "Modern collaborative development workspace with real-time messaging and team collaboration features.",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Firebase"],
        category: "Next.js",
        githubUrl: "https://github.com/TheLasinduTharumithe/chatnix.git",
        liveUrl: "https://tfjp8t-3000.csb.app" // Added live URL for Chatnix
    },
    {
        id: 6,
        title: "Bus Reservation System",
        description: "Complete bus reservation system with booking management, seat selection, and payment integration.",
        technologies: ["Java", "JavaFX", "MySQL", "CSS", "JDBC"],
        category: "JavaFX",
        githubUrl: "https://github.com/TheLasinduTharumithe/Bus-Reservation-System.git",
        liveUrl: "#"
    }
];

const categoryIcons = {
    "All": "🌟",
    "C# .NET": "💠",
    "Python": "🐍",
    "Next.js": "⚡",
    "JavaFX": "☕"
};

export default function Projects() {
    const categories = ["All", "C# .NET", "Python", "Next.js", "JavaFX"];
    const [activeCategory, setActiveCategory] = useState("All");
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(project => project.category === activeCategory);

    const getTechIcon = (tech: string) => {
        const icons: { [key: string]: string } = {
            "C#": "💠",
            ".NET": "🟣",
            "SQL Server": "🗄️",
            "Entity Framework": "⚙️",
            "ASP.NET MVC": "🌐",
            "Python": "🐍",
            "Pandas": "🐼",
            "NumPy": "🔢",
            "Matplotlib": "📊",
            "ttkbootstrap": "🎨",
            "Scikit-learn": "🤖",
            "Next.js": "⚡",
            "TypeScript": "📘",
            "Tailwind CSS": "🎨",
            "Stripe": "💳",
            "MongoDB": "🍃",
            "Node.js": "🟢",
            "Firebase": "🔥",
            "Java": "☕",
            "JavaFX": "🎭",
            "MySQL": "🐬",
            "CSS": "🎨",
            "JDBC": "🔗",
            "Framer Motion": "🎬",
            "Vercel": "▲"
        };
        return icons[tech] || "⚡";
    };

    const getProjectButtons = (project: Project) => {
        // Special case for Chatnix - Show "Visit Site" button
        if (project.title === "Chatnix" && project.liveUrl && project.liveUrl !== "#") {
            return (
                <>
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 group/btn hover:transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/25"
                    >
                        <svg className="w-4 h-4 group-hover/btn:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                        </svg>
                        Visit Site
                    </a>
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-700/50 hover:bg-gray-600 text-gray-300 hover:text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 group/btn hover:transform hover:scale-105"
                    >
                        <svg className="w-4 h-4 group-hover/btn:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        Code
                    </a>
                </>
            );
        }

        // Special case for Portfolio - Show "Visit GitHub" button
        if (project.title === "My Portfolio" && project.githubUrl && project.githubUrl !== "#") {
            return (
                <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 group/btn hover:transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
                >
                    <svg className="w-4 h-4 group-hover/btn:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    Visit GitHub
                </a>
            );
        }

        // Default button configuration for other projects
        return (
            <>
                {project.githubUrl && project.githubUrl !== "#" && (
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gray-700/50 hover:bg-gray-600 text-gray-300 hover:text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 group/btn hover:transform hover:scale-105"
                    >
                        <svg className="w-4 h-4 group-hover/btn:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        Code
                    </a>
                )}
                {project.liveUrl && project.liveUrl !== "#" && (
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 group/btn hover:transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                    >
                        <svg className="w-4 h-4 group-hover/btn:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                        </svg>
                        Live Demo
                    </a>
                )}
                {(project.liveUrl === "#" || !project.liveUrl) && project.githubUrl !== "#" && (
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 group/btn hover:transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/25"
                    >
                        <svg className="w-4 h-4 group-hover/btn:animate-bounce" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        View Code
                    </a>
                )}
            </>
        );
    };

    return (
        <section id="projects" ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
                <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '6s' }}></div>
            </div>

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="w-6 h-px bg-blue-400"></div>
                        <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Portfolio</span>
                        <div className="w-6 h-px bg-blue-400"></div>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        A collection of my recent work showcasing expertise across different technologies and domains
                    </p>
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map((category, index) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`group relative flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                                activeCategory === category
                                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                                    : 'glass-card text-gray-300 hover:text-white hover:border-blue-400/50'
                            } ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <span className="text-lg">{categoryIcons[category as keyof typeof categoryIcons]}</span>
                            {category}
                            {activeCategory === category && (
                                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            className={`group glass-card rounded-3xl overflow-hidden border border-gray-700 hover:border-blue-400/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 ${
                                isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
                            }`}
                            style={{ animationDelay: `${index * 150}ms` }}
                        >
                            {/* Project Header */}
                            <div className="p-6 border-b border-gray-700/50">
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                                        {project.title}
                                    </h3>
                                    <span className="text-2xl">
                                        {categoryIcons[project.category as keyof typeof categoryIcons]}
                                    </span>
                                </div>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            {/* Technologies */}
                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="inline-flex items-center gap-1 bg-gray-700/50 backdrop-blur-sm px-3 py-1.5 rounded-xl text-xs font-medium text-blue-300 border border-gray-600 group-hover:border-blue-400/30 transition-all duration-300"
                                        >
                                            <span className="text-xs">{getTechIcon(tech)}</span>
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Action Buttons */}
                                <div className={`flex gap-3 ${project.title === "My Portfolio" ? '' : ''}`}>
                                    {getProjectButtons(project)}
                                </div>
                            </div>

                            {/* Hover Effect Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl -z-10"></div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className={`text-center mt-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '800ms' }}>
                    <p className="text-gray-400 mb-6 text-lg">
                        Interested in collaborating on your next project?
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
                    >
                        <span>Let&apos;s Build Something Amazing</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}