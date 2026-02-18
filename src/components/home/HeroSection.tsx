"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="relative min-h-[100vh] flex items-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/images/hero-bg.png"
                    alt="Професионален водопроводчик на работа"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy/60" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/50 via-transparent to-transparent" />
            </div>

            {/* Decorative elements */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-orange/10 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-navy-light/20 rounded-full blur-3xl" />

            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
                <div className="max-w-3xl">
                    {/* Badge */}
                    <div className="animate-fade-in-up inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-white/90 text-sm font-medium">
                            На разположение 24/7 — Варна
                        </span>
                    </div>

                    {/* Headline */}
                    <h1
                        className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up"
                        style={{ animationDelay: "0.1s" }}
                    >
                        Бърза и надеждна{" "}
                        <span className="text-orange">ВиК помощ</span>
                        <br />
                        <span className="text-white/90">— Варна</span>
                    </h1>

                    {/* Subtitle */}
                    <p
                        className="text-lg sm:text-xl text-white/80 mb-8 max-w-xl leading-relaxed animate-fade-in-up"
                        style={{ animationDelay: "0.2s" }}
                    >
                        Реагираме до 60 минути. Лицензирани майстори. Без скрити такси. Вашият надежден ВиК партньор във Варна.
                    </p>

                    {/* CTAs */}
                    <div
                        className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-up"
                        style={{ animationDelay: "0.3s" }}
                    >
                        <a
                            href="tel:+359988220674"
                            className="inline-flex items-center justify-center gap-3 bg-orange hover:bg-orange-hover text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-orange/30 active:scale-95 animate-pulse-glow"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Обади се сега
                        </a>
                        <Link
                            href="/kontakti"
                            className="inline-flex items-center justify-center gap-3 border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-2xl text-lg transition-all duration-300 hover:border-white/60 active:scale-95"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Изпрати запитване
                        </Link>
                    </div>

                    {/* Trust Badges */}
                    <div
                        className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-in-up"
                        style={{ animationDelay: "0.4s" }}
                    >
                        {[
                            { icon: "✅", text: "Лицензирани" },
                            { icon: "⏱", text: "Бърза реакция" },
                            { icon: "⭐", text: "5★ Оценка" },
                            { icon: "🛡", text: "Гаранция" },
                        ].map((badge) => (
                            <div
                                key={badge.text}
                                className="flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3"
                            >
                                <span className="text-lg">{badge.icon}</span>
                                <span className="text-white/90 text-sm font-medium">{badge.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
                    <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
                        <div className="w-1.5 h-3 bg-white/60 rounded-full" />
                    </div>
                </div>
            </div>
        </section>
    );
}
