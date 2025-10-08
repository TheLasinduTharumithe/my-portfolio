"use client";

import { useState, useEffect, useRef } from 'react';

export default function Contact() {
    const [isVisible, setIsVisible] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000));

        alert('Message sent successfully! I\'ll get back to you soon. (This is a demo)');
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitting(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.id]: e.target.value
        }));
    };

    const contactInfo = [
        {
            icon: (
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            label: "Email",
            value: "ThelasinduTharumitha@gmail.com",
            link: "mailto:ThelasinduTharumitha@gmail.com",
            color: "from-blue-500 to-cyan-600"
        },
        {
            icon: (
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            label: "Location",
            value: "Matara, Sri Lanka",
            link: "#",
            color: "from-green-500 to-emerald-600"
        },
        {
            icon: (
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            label: "Response Time",
            value: "Within 24 hours",
            link: "#",
            color: "from-purple-500 to-pink-600"
        }
    ];

    const socialLinks = [
        {
            name: "GitHub",
            icon: (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
            ),
            url: "https://github.com/TheLasinduTharumithe",
            color: "hover:from-gray-700 hover:to-gray-800"
        },
        {
            name: "LinkedIn",
            icon: (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
            ),
            url: "https://www.linkedin.com/in/lasindu-tharumitha-270337386/",
            color: "hover:from-blue-600 hover:to-blue-700"
        },
        {
            name: "Twitter",
            icon: (
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
            ),
            url: "#",
            color: "hover:from-cyan-500 hover:to-blue-500"
        }
    ];

    return (
        <section id="contact" ref={sectionRef} className="py-12 md:py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
            {/* Animated Background - Reduced on mobile */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 left-4 w-48 h-48 md:top-1/4 md:left-10 md:w-96 md:h-96 bg-blue-500/5 rounded-full blur-2xl md:blur-3xl animate-float"></div>
                <div className="absolute bottom-1/4 right-4 w-40 h-40 md:bottom-1/4 md:right-10 md:w-80 md:h-80 bg-purple-500/5 rounded-full blur-2xl md:blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
                <div className="absolute top-1/2 left-1/4 w-32 h-32 md:left-1/3 md:w-64 md:h-64 bg-cyan-500/5 rounded-full blur-2xl md:blur-3xl animate-float" style={{ animationDelay: '6s' }}></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6">
                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <div className="inline-flex items-center gap-2 md:gap-3 mb-4">
                        <div className="w-4 md:w-6 h-px bg-blue-400"></div>
                        <span className="text-blue-400 font-semibold text-xs md:text-sm uppercase tracking-wider">Contact</span>
                        <div className="w-4 md:w-6 h-px bg-blue-400"></div>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 px-4">
                        Let&apos;s <span className="gradient-text">Work Together</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto px-4">
                        Ready to bring your ideas to life? Let&apos;s discuss how we can create something amazing together.
                    </p>
                </div>

                <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12">
                    {/* Contact Information */}
                    <div className={`space-y-6 md:space-y-8 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`}>
                        <div>
                            <h3 className="text-xl sm:text-2xl font-bold mb-4 md:mb-6 flex items-center gap-2 md:gap-3">
                                <span className="text-blue-400 text-lg md:text-xl">💬</span>
                                Get In Touch
                            </h3>
                            <p className="text-gray-400 mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
                                I&apos;m always excited to hear about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
                            </p>
                        </div>

                        {/* Contact Info Cards */}
                        <div className="space-y-3 md:space-y-4">
                            {contactInfo.map((info, index) => (
                                <a
                                    key={info.label}
                                    href={info.link}
                                    className={`group glass-card p-4 md:p-6 rounded-xl md:rounded-2xl border border-gray-700 hover:border-transparent transition-all duration-500 hover:transform hover:scale-105 flex items-center gap-3 md:gap-4 ${
                                        isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'
                                    }`}
                                    style={{ animationDelay: `${index * 100}ms` }} // Reduced delay for mobile
                                >
                                    <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r ${info.color} rounded-lg md:rounded-xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-shadow duration-300 flex-shrink-0`}>
                                        {info.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-gray-400 text-xs md:text-sm font-medium">{info.label}</p>
                                        <p className="text-white font-semibold group-hover:text-blue-400 transition-colors duration-300 text-sm md:text-base truncate">
                                            {info.value}
                                        </p>
                                    </div>
                                    <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </a>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '400ms' }}>
                            <h4 className="text-base md:text-lg font-semibold mb-3 md:mb-4 text-gray-300">Follow Me</h4>
                            <div className="flex gap-2 md:gap-3">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`group relative p-2.5 md:p-3 rounded-lg md:rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-700 text-gray-400 hover:text-white transition-all duration-300 hover:transform hover:scale-110 ${social.color}`}
                                        style={{ animationDelay: `${index * 50}ms` }}
                                    >
                                        {social.icon}
                                        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap hidden md:block">
                                            {social.name}
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Availability Status */}
                        <div className={`glass-card p-4 md:p-6 rounded-xl md:rounded-2xl border border-green-500/20 ${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '500ms' }}>
                            <div className="flex items-center gap-2 md:gap-3">
                                <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
                                <div>
                                    <p className="text-white font-semibold text-sm md:text-base">Available for new projects</p>
                                    <p className="text-gray-400 text-xs md:text-sm">Currently accepting freelance work</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0 translate-y-8'}`} style={{ animationDelay: '200ms' }}>
                        <form onSubmit={handleSubmit} className="glass-card p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-gray-700">
                            <h3 className="text-xl sm:text-2xl font-bold mb-4 md:mb-6 flex items-center gap-2 md:gap-3">
                                <span className="text-blue-400 text-lg md:text-xl">📧</span>
                                Send Message
                            </h3>

                            <div className="space-y-4 md:space-y-6">
                                {/* Name Field */}
                                <div className="group">
                                    <label htmlFor="name" className="block text-gray-300 mb-2 font-medium text-sm md:text-base">Your Name</label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            id="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full bg-gray-800/50 border border-gray-600 rounded-lg md:rounded-xl px-3 md:px-4 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 transition-all duration-300 group-hover:border-blue-400/50 text-sm md:text-base"
                                            placeholder="Enter your full name"
                                            required
                                        />
                                        <div className="absolute inset-y-0 right-3 flex items-center">
                                            <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-focus-within:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div className="group">
                                    <label htmlFor="email" className="block text-gray-300 mb-2 font-medium text-sm md:text-base">Email Address</label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className="w-full bg-gray-800/50 border border-gray-600 rounded-lg md:rounded-xl px-3 md:px-4 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 transition-all duration-300 group-hover:border-blue-400/50 text-sm md:text-base"
                                            placeholder="your.email@example.com"
                                            required
                                        />
                                        <div className="absolute inset-y-0 right-3 flex items-center">
                                            <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-focus-within:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Message Field */}
                                <div className="group">
                                    <label htmlFor="message" className="block text-gray-300 mb-2 font-medium text-sm md:text-base">Your Message</label>
                                    <div className="relative">
                                        <textarea
                                            id="message"
                                            rows={4}
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            className="w-full bg-gray-800/50 border border-gray-600 rounded-lg md:rounded-xl px-3 md:px-4 py-3 md:py-4 text-white focus:outline-none focus:border-blue-500 transition-all duration-300 group-hover:border-blue-400/50 resize-none text-sm md:text-base"
                                            placeholder="Tell me about your project or just say hello..."
                                            required
                                        ></textarea>
                                        <div className="absolute top-3 right-3">
                                            <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-focus-within:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`w-full group relative bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3 md:py-4 rounded-lg md:rounded-xl font-semibold transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl md:hover:shadow-2xl hover:shadow-blue-500/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-sm md:text-base ${
                                        isSubmitting ? 'animate-pulse' : ''
                                    }`}
                                >
                                    {isSubmitting ? (
                                        <div className="flex items-center justify-center gap-2">
                                            <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            Sending Message...
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center gap-2">
                                            <span>Send Message</span>
                                            <svg className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </div>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}