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
            { threshold: 0.2 }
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
        <section id="qualifications" ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-20 right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
                <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-green-500/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '6s' }}></div>
            </div>

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="w-6 h-px bg-blue-400"></div>
                        <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Credentials</span>
                        <div className="w-6 h-px bg-blue-400"></div>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Qualifications & <span className="gradient-text">Certifications</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Validated expertise through accredited education and professional certifications
                    </p>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {filters.map((filter, index) => {
                        const type = qualificationTypes[filter] || { icon: "🌟", color: "from-gray-500 to-gray-700", gradient: "bg-gradient-to-r from-gray-500 to-gray-700" };
                        return (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`group relative flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                                    activeFilter === filter
                                        ? `${type.gradient} text-white shadow-lg shadow-blue-500/25`
                                        : 'glass-card text-gray-300 hover:text-white hover:border-blue-400/50'
                                } ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}
                                style={{ animationDelay: `${index * 80}ms` }}
                            >
                                <span className="text-lg">{type.icon}</span>
                                {filter}
                                {activeFilter === filter && (
                                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Timeline */}
                <div className="max-w-6xl mx-auto">
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 rounded-full opacity-20"></div>

                        {/* Qualifications Grid */}
                        <div className="space-y-8">
                            {filteredQualifications.map((qualification, index) => {
                                const type = getQualificationType(qualification.title);
                                const typeConfig = qualificationTypes[type] || { icon: "📜", color: "from-blue-500 to-cyan-600", gradient: "bg-gradient-to-r from-blue-500 to-cyan-600" };

                                return (
                                    <div
                                        key={qualification.id}
                                        className={`relative flex flex-col md:flex-row items-start gap-8 ${
                                            index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                        } ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}
                                        style={{ animationDelay: `${index * 150}ms` }}
                                    >
                                        {/* Timeline Dot */}
                                        <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/25 z-10"></div>

                                        {/* Content Card */}
                                        <div className={`glass-card rounded-3xl p-6 border-l-4 ${typeConfig.gradient.replace('bg-gradient-to-r', 'border-l')} ml-12 md:ml-0 md:flex-1 group hover:transform hover:scale-105 transition-all duration-500`}>
                                            {/* Header */}
                                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                                <div className="flex items-start gap-4 mb-3 md:mb-0">
                                                    <div className={`w-12 h-12 ${typeConfig.gradient} rounded-2xl flex items-center justify-center text-white text-lg shadow-lg`}>
                                                        {typeConfig.icon}
                                                    </div>
                                                    <div>
                                                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">
                                                            {qualification.title}
                                                        </h3>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className="text-lg">{institutionIcons[qualification.institution] || "🏛️"}</span>
                                                            <span className="text-blue-400 font-medium">{qualification.institution}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Year Badge */}
                                                <div className={`inline-flex items-center gap-2 ${typeConfig.gradient} text-white px-4 py-2 rounded-2xl font-semibold text-sm shadow-lg`}>
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                    {qualification.year}
                                                </div>
                                            </div>

                                            {/* Description */}
                                            <p className="text-gray-300 mb-6 leading-relaxed">
                                                {qualification.description}
                                            </p>

                                            {/* Action Buttons */}
                                            <div className="flex gap-3">
                                                {qualification.certificateUrl && (
                                                    <button
                                                        onClick={() => viewCertificate(qualification.certificateUrl!)}
                                                        className="group/btn flex items-center gap-2 bg-gray-700/50 hover:bg-gray-600 text-gray-300 hover:text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 hover:transform hover:scale-105"
                                                    >
                                                        <svg className="w-4 h-4 group-hover/btn:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                                        className="group/btn flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                                                    >
                                                        <svg className="w-4 h-4 group-hover/btn:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                        </svg>
                                                        Download PDF
                                                    </a>
                                                )}
                                            </div>
                                        </div>

                                        {/* Connection Line for Mobile */}
                                        <div className="absolute left-6 top-12 w-6 h-px bg-blue-400 opacity-50 md:hidden"></div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '800ms' }}>
                    {[
                        { number: qualifications.length, label: "Total Certifications", icon: "📜" },
                        { number: 3, label: "Institutions", icon: "🏛️" },
                        { number: 4, label: "Years Journey", icon: "⏳" },
                        { number: "100%", label: "Verified", icon: "✅" }
                    ].map((stat, index) => (
                        <div
                            key={stat.label}
                            className="glass-card text-center p-6 rounded-3xl border border-gray-700 hover:border-blue-400/50 transition-all duration-300 hover:transform hover:scale-105"
                        >
                            <div className="text-3xl mb-2">{stat.icon}</div>
                            <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                            <div className="text-gray-400 text-sm">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className={`text-center mt-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '1000ms' }}>
                    <p className="text-gray-400 mb-6 text-lg">
                        Ready to see how my qualifications can benefit your organization?
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
                    >
                        <span>Let&apos;s Discuss Opportunities</span>
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}