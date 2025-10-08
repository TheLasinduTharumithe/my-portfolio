"use client";

import { useState, useEffect, useRef } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const headerRef = useRef<HTMLElement>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const navItems = [
        { name: 'Home', href: '#home', icon: '🏠' },
        { name: 'About', href: '#about', icon: '👨‍💻' },
        { name: 'Projects', href: '#projects', icon: '🚀' },
        { name: 'Qualifications', href: '#qualifications', icon: '🎓' },
        { name: 'Contact', href: '#contact', icon: '📧' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            // More sensitive scroll detection for mobile
            setIsScrolled(window.scrollY > 20);

            // Update active section based on scroll position
            const sections = navItems.map(item => item.href.substring(1));
            const currentSection = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // Adjusted threshold for mobile
                    return rect.top <= 150 && rect.bottom >= 150;
                }
                return false;
            });

            if (currentSection) {
                setActiveSection(currentSection);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [navItems]);

    useEffect(() => {
        // Close mobile menu when clicking outside
        const handleClickOutside = (event: MouseEvent) => {
            if (headerRef.current &&
                !headerRef.current.contains(event.target as Node) &&
                menuButtonRef.current &&
                !menuButtonRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        // Close menu on escape key
        const handleEscapeKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
            }
        };

        // Close menu on resize (for better mobile experience)
        const handleResize = () => {
            if (window.innerWidth >= 1024) { // lg breakpoint
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscapeKey);
        window.addEventListener('resize', handleResize);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscapeKey);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
            document.body.style.touchAction = 'none';
        } else {
            document.body.style.overflow = 'unset';
            document.body.style.touchAction = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
            document.body.style.touchAction = 'unset';
        };
    }, [isMenuOpen]);

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            setIsMenuOpen(false);
        }
    };

    const downloadCV = () => {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Lasindu_Tharumitha_CV.pdf';
        link.click();
        setIsMenuOpen(false);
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
            <nav className="container mx-auto px-4 sm:px-6 py-2 md:py-3">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <a
                        href="#home"
                        className="group flex items-center gap-2 md:gap-3 flex-shrink-0"
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection('#home');
                        }}
                    >
                        <div className="relative">
                            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg md:rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all duration-300 group-hover:scale-110">
                                <span className="text-white font-bold text-sm md:text-lg">LT</span>
                            </div>
                            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg md:rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                        </div>
                        <div className="hidden sm:block">
                            <div className="text-white font-bold text-base md:text-lg leading-tight">Lasindu</div>
                            <div className="text-gray-400 text-xs">Software Engineer</div>
                        </div>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.href);
                                }}
                                className={`group relative flex items-center gap-2 px-3 md:px-4 py-2 md:py-3 rounded-lg md:rounded-xl font-medium transition-all duration-300 ${
                                    activeSection === item.href.substring(1)
                                        ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20'
                                        : 'text-gray-300 hover:text-blue-400 hover:bg-gray-800/50'
                                }`}
                            >
                                <span className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {item.icon}
                                </span>
                                <span className="text-sm md:text-base whitespace-nowrap">{item.name}</span>

                                {/* Active indicator */}
                                {activeSection === item.href.substring(1) && (
                                    <div className="absolute -bottom-1 md:-bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full animate-pulse"></div>
                                )}

                                {/* Hover effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg md:rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </a>
                        ))}
                    </div>

                    {/* Desktop Download CV Button */}
                    <div className="hidden lg:flex items-center flex-shrink-0">
                        <button
                            onClick={downloadCV}
                            className="group flex items-center gap-2 ml-2 md:ml-4 px-3 md:px-4 py-2 md:py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg md:rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 text-sm md:text-base whitespace-nowrap"
                        >
                            <svg className="w-3 h-3 md:w-4 md:h-4 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span>Download CV</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center gap-2 md:gap-4 lg:hidden">
                        {/* Download CV Button - Mobile */}
                        <button
                            onClick={downloadCV}
                            className="p-1.5 md:p-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-md md:rounded-lg transition-all duration-300 hover:transform hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25 flex-shrink-0"
                            aria-label="Download CV"
                        >
                            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </button>

                        <button
                            ref={menuButtonRef}
                            className="relative p-1.5 md:p-2 text-gray-300 hover:text-blue-400 transition-all duration-300 group flex-shrink-0"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu"
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                        >
                            <div className="relative w-5 h-5 md:w-6 md:h-6">
                                <span className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 md:w-4 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1'
                                }`}></span>
                                <span className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 md:w-4 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen ? 'opacity-0' : 'opacity-100'
                                }`}></span>
                                <span className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 md:w-4 h-0.5 bg-current rounded-full transition-all duration-300 ${
                                    isMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1'
                                }`}></span>
                            </div>

                            {/* Button glow effect */}
                            <div className="absolute inset-0 bg-blue-400/10 rounded-md md:rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    id="mobile-menu"
                    className={`lg:hidden transition-all duration-300 overflow-hidden ${
                        isMenuOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div className="glass-card rounded-xl md:rounded-2xl p-3 md:p-4 space-y-1 md:space-y-2 border border-gray-700/50 backdrop-blur-xl">
                        {navItems.map((item, index) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.href);
                                }}
                                className={`group flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2 md:py-3 rounded-lg md:rounded-xl font-medium transition-all duration-300 ${
                                    activeSection === item.href.substring(1)
                                        ? 'text-blue-400 bg-blue-400/10 border border-blue-400/20'
                                        : 'text-gray-300 hover:text-blue-400 hover:bg-gray-800/50'
                                }`}
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <span className="text-base md:text-lg flex-shrink-0">{item.icon}</span>
                                <span className="text-sm md:text-base flex-1">{item.name}</span>

                                {/* Active indicator for mobile */}
                                {activeSection === item.href.substring(1) && (
                                    <div className="ml-2 w-1.5 h-1.5 md:w-2 md:h-2 bg-blue-400 rounded-full animate-pulse flex-shrink-0"></div>
                                )}

                                <svg className={`w-3 h-3 md:w-4 md:h-4 text-gray-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 ${
                                    activeSection === item.href.substring(1) ? 'text-blue-400' : ''
                                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        ))}

                        {/* Download CV Button - Mobile Menu */}
                        <button
                            onClick={downloadCV}
                            className="w-full group flex items-center justify-center gap-2 px-3 md:px-4 py-2 md:py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-lg md:rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 mt-2 text-sm md:text-base"
                        >
                            <svg className="w-3 h-3 md:w-4 md:h-4 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                    onClick={() => setIsMenuOpen(false)}
                    aria-hidden="true"
                />
            )}
        </header>
    );
}