"use client";

import { useState, useEffect, useRef } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const headerRef = useRef(null);

    const navItems = [
        { name: 'Home', href: '#home', icon: '🏠' },
        { name: 'About', href: '#about', icon: '👨‍💻' },
        { name: 'Projects', href: '#projects', icon: '🚀' },
        { name: 'Qualifications', href: '#qualifications', icon: '🎓' },
        { name: 'Contact', href: '#contact', icon: '📧' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            // Update active section based on scroll position
            const sections = navItems.map(item => item.href.substring(1));
            const currentSection = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });

            if (currentSection) {
                setActiveSection(currentSection);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Close mobile menu when clicking outside
        const handleClickOutside = (event: MouseEvent) => {
            if (headerRef.current && !(headerRef.current as HTMLElement).contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    const downloadCV = () => {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Lasindu_Tharumitha_CV.pdf';
        link.click();
    };

    return (
        <header
            ref={headerRef}
            className={`fixed top-0 w-full z-50 transition-all duration-500 ${
                isScrolled
                    ? 'bg-gray-900/95 backdrop-blur-xl shadow-2xl shadow-black/20 border-b border-gray-800/50'
                    : 'bg-transparent'
            }`}
        >
            <nav className="container mx-auto px-6 py-3">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <a
                        href="#home"
                        className="group flex items-center gap-3"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection('#home');
                        }}
                    >
                        <div className="relative">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all duration-300 group-hover:scale-110">
                                <span className="text-white font-bold text-lg">LT</span>
                            </div>
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                        </div>
                        <div className="hidden sm:block">
                            <div className="text-white font-bold text-lg leading-tight">Lasindu</div>
                            <div className="text-gray-400 text-xs">Software Engineer</div>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navItems.map((item, index) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.href);
                                }}
                                className={`group relative flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                                    activeSection === item.href.substring(1)
                                        ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20'
                                        : 'text-gray-300 hover:text-blue-400 hover:bg-gray-800/50'
                                }`}
                            >
                                <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {item.icon}
                                </span>
                                {item.name}

                                {/* Active indicator */}
                                {activeSection === item.href.substring(1) && (
                                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
                                )}

                                {/* Hover effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </a>
                        ))}

                        {/* Download CV Button */}
                        <button
                            onClick={downloadCV}
                            className="group flex items-center gap-2 ml-4 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                        >
                            <svg className="w-4 h-4 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span className="hidden sm:block">Download CV</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-4 lg:hidden">
                        {/* Download CV Button - Mobile */}
                        <button
                            onClick={downloadCV}
                            className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg transition-all duration-300 hover:transform hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25"
                            aria-label="Download CV"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </button>

                        <button
                            className="relative p-2 text-gray-300 hover:text-blue-400 transition-all duration-300 group"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <div className="relative w-6 h-6">
                                <span className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1'
                                }`}></span>
                                <span className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen ? 'opacity-0' : 'opacity-100'
                                }`}></span>
                                <span className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1'
                                }`}></span>
                            </div>

                            {/* Button glow effect */}
                            <div className="absolute inset-0 bg-blue-400/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`lg:hidden transition-all duration-500 overflow-hidden ${
                    isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}>
                    <div className="glass-card rounded-2xl p-4 space-y-2 border border-gray-700/50 backdrop-blur-xl">
                        {navItems.map((item, index) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.href);
                                }}
                                className={`group flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                                    activeSection === item.href.substring(1)
                                        ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20'
                                        : 'text-gray-300 hover:text-blue-400 hover:bg-gray-800/50'
                                }`}
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <span className="text-base">{item.icon}</span>
                                <span>{item.name}</span>

                                {/* Active indicator for mobile */}
                                {activeSection === item.href.substring(1) && (
                                    <div className="ml-auto w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                                )}

                                <svg className={`w-4 h-4 ml-auto text-gray-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300 ${
                                    activeSection === item.href.substring(1) ? 'text-blue-400' : ''
                                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        ))}

                        {/* Download CV Button - Mobile Menu */}
                        <button
                            onClick={downloadCV}
                            className="w-full group flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 mt-2"
                        >
                            <svg className="w-4 h-4 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Download CV
                        </button>
                    </div>
                </div>
            </nav>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-700/50">
                <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                    style={{
                        width: `${(navItems.findIndex(item => item.href.substring(1) === activeSection) + 1) / navItems.length * 100}%`
                    }}
                ></div>
            </div>
        </header>
    );
}