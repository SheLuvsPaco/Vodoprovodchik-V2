"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { href: "/", label: "Начало" },
        { href: "/uslugi", label: "Услуги" },
        { href: "/za-nas", label: "За нас" },
        { href: "/kontakti", label: "Контакти" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-white/95 backdrop-blur-md shadow-lg py-2"
                : "bg-navy py-3"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg transition-all duration-300 ${isScrolled
                                ? "bg-navy text-white"
                                : "bg-white text-navy"
                                }`}
                        >
                            <span className="font-[family-name:var(--font-heading)]">ВиК</span>
                        </div>
                        <div className="hidden sm:block">
                            <span
                                className={`font-[family-name:var(--font-heading)] font-bold text-lg leading-tight transition-colors duration-300 ${isScrolled ? "text-navy" : "text-white"
                                    }`}
                            >
                                ВиК Услуги
                            </span>
                            <span
                                className={`block text-xs transition-colors duration-300 ${isScrolled ? "text-gray-500" : "text-white/70"
                                    }`}
                            >
                                Варна
                            </span>
                        </div>
                    </Link>

                    {/* Phone - Center */}
                    <a
                        href="tel:+359988220674"
                        className={`hidden md:flex items-center gap-2 font-semibold text-sm transition-colors duration-300 hover:text-orange ${isScrolled ? "text-navy" : "text-white"
                            }`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        +359 98 822 0674
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-medium transition-colors duration-300 hover:text-orange relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-orange after:transition-all after:duration-300 hover:after:w-full ${isScrolled ? "text-gray-700" : "text-white/90"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className="flex items-center gap-2">
                        {/* Mobile phone icon */}
                        <a
                            href="tel:+359988220674"
                            className={`sm:hidden p-2.5 rounded-xl transition-all duration-300 ${isScrolled
                                ? "bg-orange text-white"
                                : "bg-white/10 text-white border border-white/20"
                                }`}
                            aria-label="Обадете се"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </a>

                        {/* Desktop CTA */}
                        <a
                            href="tel:+359988220674"
                            className="hidden sm:inline-flex items-center gap-2 bg-orange hover:bg-orange-hover text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-all duration-300 hover:shadow-lg hover:shadow-orange/25 active:scale-95"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Обади се сега
                        </a>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`lg:hidden p-2 rounded-lg transition-colors ${isScrolled ? "text-navy hover:bg-gray-100" : "text-white hover:bg-white/10"
                                }`}
                            aria-label="Меню"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-300 ${isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className={`px-4 pb-4 pt-2 space-y-1 ${isScrolled ? "bg-white" : "bg-navy"}`}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isScrolled
                                ? "text-gray-700 hover:bg-gray-50 hover:text-orange"
                                : "text-white/90 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <a
                        href="tel:+359988220674"
                        className="flex items-center justify-center gap-2 bg-orange text-white font-semibold px-4 py-3 rounded-xl text-sm mt-2 hover:bg-orange-hover transition-colors"
                    >
                        📞 Обади се сега
                    </a>
                </div>
            </div>
        </header>
    );
}
