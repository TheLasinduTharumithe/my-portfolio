"use client";

import { useState, useEffect, useRef } from 'react';
import { Qualification } from '../types';

const qualifications: Qualification[] = [
    {
        id: 1,
        title: "HND in Software Engineering",
        institution: "Pearson BTEC",
        year: "2025",
        description: "Higher National Diploma in Software Engineering with distinction grades in core modules including Programming, Database Design, and Web Development.",
        certificateUrl: "/certificates/hnd-software-engineering.pdf"
    },
    {
        id: 2,
        title: "Diploma in IT",
        institution: "Esoft Metro Campus",
        year: "2024",
        description: "I was awarded the Level 3 Diploma in Information Technology after successful completion of an accredited program from the Skills & Education Group Awards. This UK-affiliated award was issued on January 16, 2025.",
        certificateUrl: "/Diploma in IT Certificate.pdf"
    },
    {
        id: 3,
        title: "Diploma in English",
        institution: "Esoft Metro Campus",
        year: "2024",
        description: "I successfully completed a Diploma in English from ESOFT Metro Campus. This qualification was awarded on August 26, 2024, strengthening my professional communication abilities.",
        certificateUrl: "/Diploma in English.pdf"
    },
    {
        id: 4,
        title: "Front End Web Development",
        institution: "Moratuwa University",
        year: "2025",
        description: "I participated in the \"Front-End Web Development\" online learning programme conducted by the Department of Information Technology at the University of Moratuwa. This course provided specialized training in building user interfaces for the web.",
        certificateUrl: "/Front-End_Web_Development_E-Certificate.pdf"
    },
    {
        id: 5,
        title: "Web Design for Beginners",
        institution: "Moratuwa University",
        year: "2025",
        description: "I completed the \"Web Design for Beginners\" online learning programme, which was conducted by the Department of Information Technology, Faculty of Information Technology, University of Moratuwa. This course established my foundational knowledge in web design principles.",
        certificateUrl: "/Web_Design_for_Beginners_E-Certificate.pdf"
    },
    {
        id: 6,
        title: "Python for Beginners",
        institution: "Moratuwa University",
        year: "2025",
        description: "I participated in the \"Python for Beginners\" online learning programme, which was conducted by the Department of Computer Science & Engineering at the University of Moratuwa's Faculty of Engineering. The certificate was issued on August 6, 2025.",
        certificateUrl: "/Python_for_Beginners_E-Certificate.pdf"
    },
    {
        id: 7,
        title: "Codemaster",
        institution: "Esoft Metro Campus",
        year: "2025",
        description: "I participated in the CODE MASTER 2.0 Hackathon, a competitive coding event conducted by ESOFT Metro Campus, Matara on August 3, 2025.",
        certificateUrl: "/Codemaster Certificate.pdf"
    },
    {
        id: 8,
        title: "Martial Art",
        institution: "Esoft Metro Campus",
        year: "2019",
        description: "I was awarded a certificate for participating in an International Martial Arts Training Programme held on January 14, 2019, at Dharmasoka College, Ambalangoda. The training was conducted by Master Derek Sumner, a 7th Dan Kukkiwan Master Instructor",
        certificateUrl: "/Martial Arts Certificate.pdf"
    }
];

const institutionIcons: { [key: string]: string } = {
    "Pearson BTEC": "🎓",
    "Esoft Metro Campus": "🏫",
    "Moratuwa University": "🏛️"
};

const qualificationTypes: { [key: string]: { icon: string, color: string, gradient: string } } = {
    "HND": { icon: "💠", color: "from-blue-500 to-cyan-600", gradient: "bg-gradient-to-r from-blue-500 to-cyan-600" },
    "Diploma": { icon: "📜", color: "from-green-500 to-emerald-600", gradient: "bg-gradient-to-r from-green-500 to-emerald-600" },
    "Front End": { icon: "⚡", color: "from-purple-500 to-pink-600", gradient: "bg-gradient-to-r from-purple-500 to-pink-600" },
    "Web Design": { icon: "🎨", color: "from-orange-500 to-red-600", gradient: "bg-gradient-to-r from-orange-500 to-red-600" },
    "Python": { icon: "🐍", color: "from-yellow-500 to-amber-600", gradient: "bg-gradient-to-r from-yellow-500 to-amber-600" },
    "Codemaster": { icon: "🏆", color: "from-indigo-500 to-purple-600", gradient: "bg-gradient-to-r from-indigo-500 to-purple-600" },
    "Martial Art": { icon: "🥋", color: "from-red-500 to-pink-600", gradient: "bg-gradient-to-r from-red-500 to-pink-600" }
};

const getQualificationType = (title: string) => {
    if (title.includes("HND")) return "HND";
    if (title.includes("Diploma")) return "Diploma";
    if (title.includes("Front End")) return "Front End";
    if (title.includes("Web Design")) return "Web Design";
    if (title.includes("Python")) return "Python";
    if (title.includes("Codemaster")) return "Codemaster";
    if (title.includes("Martial Art")) return "Martial Art";
    return "Diploma";
};

export default function Qualifications() {
    const [isVisible, setIsVisible] = useState(false);
    const [activeFilter, setActiveFilter] = useState("All");
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 } // Reduced threshold for mobile
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const filters = ["All", "HND", "Diploma", "Front End", "Web Design", "Python", "Codemaster", "Martial Art"];

    const filteredQualifications = activeFilter === "All"
        ? qualifications
        : qualifications.filter(qual => getQualificationType(qual.title) === activeFilter);

    const viewCertificate = (url: string) => {
        window.open(url, '_blank');
    };

    return (
        <section id="qualifications" ref={sectionRef} className="py-12 md:py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
            {/* Animated Background - Reduced on mobile */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-10 right-4 w-40 h-40 md:top-20 md:right-20 md:w-80 md:h-80 bg-blue-500/5 rounded-full blur-2xl md:blur-3xl animate-float"></div>
                <div className="absolute bottom-10 left-4 w-48 h-48 md:bottom-20 md:left-20 md:w-96 md:h-96 bg-purple-500/5 rounded-full blur-2xl md:blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
                <div className="absolute top-1/2 left-8 w-32 h-32 md:left-1/3 md:w-64 md:h-64 bg-green-500/5 rounded-full blur-2xl md:blur-3xl animate-float" style={{ animationDelay: '6s' }}></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <div className="inline-flex items-center gap-2 md:gap-3 mb-4">
                        <div className="w-4 md:w-6 h-px bg-blue-400"></div>
                        <span className="text-blue-400 font-semibold text-xs md:text-sm uppercase tracking-wider">Credentials</span>
                        <div className="w-4 md:w-6 h-px bg-blue-400"></div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 px-4">
                        Qualifications & <span className="gradient-text">Certifications</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto px-4">
                        Validated expertise through accredited education and professional certifications
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-12">
                    {filters.map((filter, index) => {
                        const type = qualificationTypes[filter] || { icon: "🌟", color: "from-gray-500 to-gray-700", gradient: "bg-gradient-to-r from-gray-500 to-gray-700" };
                        return (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`group relative flex items-center gap-1 md:gap-2 px-3 py-2 md:px-5 md:py-3 rounded-xl md:rounded-2xl font-semibold transition-all duration-300 text-sm md:text-base ${
                                    activeFilter === filter
                                        ? `${type.gradient} text-white shadow-lg shadow-blue-500/25`
                                        : 'glass-card text-gray-300 hover:text-white hover:border-blue-400/50'
                                } ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}
                                style={{ animationDelay: `${index * 50}ms` }} // Reduced delay for mobile
                            >
                                <span className="text-base md:text-lg">{type.icon}</span>
                                <span className="hidden xs:inline">{filter}</span>
                                {activeFilter === filter && (
                                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 md:w-2 md:h-2 bg-white rounded-full animate-pulse"></div>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Timeline */}
                <div className="max-w-6xl mx-auto">
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 md:w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 rounded-full opacity-20"></div>

                        {/* Qualifications Grid */}
                        <div className="space-y-6 md:space-y-8">
                            {filteredQualifications.map((qualification, index) => {
                                const type = getQualificationType(qualification.title);
                                const typeConfig = qualificationTypes[type] || { icon: "📜", color: "from-blue-500 to-cyan-600", gradient: "bg-gradient-to-r from-blue-500 to-cyan-600" };

                                return (
                                    <div
                                        key={qualification.id}
                                        className={`relative flex flex-col md:flex-row items-start gap-4 md:gap-8 ${
                                            index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                        } ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}
                                        style={{ animationDelay: `${index * 100}ms` }} // Reduced delay for mobile
                                    >
                                        {/* Timeline Dot */}
                                        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/25 z-10"></div>

                                        {/* Content Card */}
                                        <div className={`glass-card rounded-2xl md:rounded-3xl p-4 md:p-6 border-l-4 ${typeConfig.gradient.replace('bg-gradient-to-r', 'border-l')} ml-8 md:ml-0 md:flex-1 group hover:transform hover:scale-105 transition-all duration-500`}>
                                            {/* Header */}
                                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3 md:mb-4">
                                                <div className="flex items-start gap-3 md:gap-4 mb-2 md:mb-0">
                                                    <div className={`w-8 h-8 md:w-12 md:h-12 ${typeConfig.gradient} rounded-lg md:rounded-2xl flex items-center justify-center text-white text-base md:text-lg shadow-lg flex-shrink-0`}>
                                                        {typeConfig.icon}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300 leading-tight">
                                                            {qualification.title}
                                                        </h3>
                                                        <div className="flex items-center gap-1 md:gap-2 mt-1">
                                                            <span className="text-base md:text-lg">{institutionIcons[qualification.institution] || "🏛️"}</span>
                                                            <span className="text-blue-400 font-medium text-sm md:text-base truncate">
                                                                {qualification.institution}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Year Badge */}
                                                <div className={`inline-flex items-center gap-1 md:gap-2 ${typeConfig.gradient} text-white px-2 md:px-4 py-1 md:py-2 rounded-lg md:rounded-2xl font-semibold text-xs md:text-sm shadow-lg self-start md:self-auto`}>
                                                    <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    {qualification.year}
                                                </div>
                                            </div>

                                            {/* Description */}
                                            <p className="text-gray-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                                                {qualification.description}
                                            </p>

                                            {/* Action Buttons */}
                                            <div className="flex flex-col xs:flex-row gap-2 md:gap-3">
                                                {qualification.certificateUrl && (
                                                    <button
                                                        onClick={() => viewCertificate(qualification.certificateUrl!)}
                                                        className="group/btn flex items-center justify-center gap-1 md:gap-2 bg-gray-700/50 hover:bg-gray-600 text-gray-300 hover:text-white px-3 md:px-4 py-2 md:py-2.5 rounded-lg md:rounded-xl font-medium transition-all duration-300 hover:transform hover:scale-105 text-sm md:text-base"
                                                    >
                                                        <svg className="w-3 h-3 md:w-4 md:h-4 group-hover/btn:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                        </svg>
                                                        View Certificate
                                                    </button>
                                                )}

                                                {/* Download Button */}
                                                {qualification.certificateUrl && (
                                                    <a
                                                        href={qualification.certificateUrl}
                                                        download
                                                        className="group/btn flex items-center justify-center gap-1 md:gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-3 md:px-4 py-2 md:py-2.5 rounded-lg md:rounded-xl font-medium transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 text-sm md:text-base"
                                                    >
                                                        <svg className="w-3 h-3 md:w-4 md:h-4 group-hover/btn:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                        </svg>
                                                        Download PDF
                                                    </a>
                                                )}
                                            </div>
                                        </div>

                                        {/* Connection Line for Mobile */}
                                        <div className="absolute left-4 top-10 w-4 h-px bg-blue-400 opacity-50 md:hidden"></div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-6 mt-12 md:mt-16 max-w-4xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '600ms' }}>
                    {[
                        { number: qualifications.length, label: "Total Certifications", icon: "📜" },
                        { number: 3, label: "Institutions", icon: "🏛️" },
                        { number: 4, label: "Years Journey", icon: "⏳" },
                        { number: "100%", label: "Verified", icon: "✅" }
                    ].map((stat, index) => (
                        <div
                            key={stat.label}
                            className="glass-card text-center p-3 md:p-6 rounded-xl md:rounded-3xl border border-gray-700 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-105"
                        >
                            <div className="text-xl md:text-3xl mb-1 md:mb-2">{stat.icon}</div>
                            <div className="text-lg md:text-2xl font-bold text-white mb-1">{stat.number}</div>
                            <div className="text-gray-400 text-xs md:text-sm leading-tight">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className={`text-center mt-12 md:mt-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '800ms' }}>
                    <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-lg px-4">
                        Ready to see how my qualifications can benefit your organization?
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 md:gap-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl font-semibold transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl md:hover:shadow-2xl hover:shadow-blue-500/25 text-sm md:text-base"
                    >
                        <span>Let&apos;s Discuss Opportunities</span>
                        <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}