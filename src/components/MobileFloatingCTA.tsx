"use client";

import { useState, useEffect } from "react";

export default function MobileFloatingCTA() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past the hero section
            setIsVisible(window.scrollY > 500);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Floating Call Button - Mobile Only */}
            <div
                className={`fixed bottom-6 right-4 z-50 sm:hidden transition-all duration-500 ${isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-20 opacity-0 pointer-events-none"
                    }`}
            >
                <a
                    href="tel:+359988220674"
                    className="flex items-center gap-2 bg-orange hover:bg-orange-hover text-white font-bold px-5 py-4 rounded-2xl shadow-2xl shadow-orange/40 transition-all duration-300 active:scale-95"
                    aria-label="Обади се сега"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-sm">Обади се</span>
                </a>
            </div>

            {/* Bottom bar for mobile - always visible */}
            <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-lg border-t border-gray-100 safe-area-bottom">
                <div className="flex items-center gap-2 px-3 py-2.5">
                    <a
                        href="tel:+359988220674"
                        className="flex-1 flex items-center justify-center gap-2 bg-orange hover:bg-orange-hover text-white font-bold py-3 rounded-xl transition-all duration-300 active:scale-95 text-sm"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        📞 Обади се сега
                    </a>
                    <a
                        href="/kontakti"
                        className="flex items-center justify-center gap-1.5 border-2 border-navy text-navy font-semibold py-3 px-4 rounded-xl transition-all duration-300 active:scale-95 text-sm"
                    >
                        ✉️
                    </a>
                </div>
            </div>
        </>
    );
}
