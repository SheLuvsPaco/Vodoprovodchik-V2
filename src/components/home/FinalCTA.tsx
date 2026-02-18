import Link from "next/link";

export default function FinalCTA() {
    return (
        <section className="relative py-20 lg:py-28 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-dark to-navy" />

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-navy-light/30 rounded-full blur-3xl" />

            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }} />

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Emergency badge */}
                <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
                    <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
                    <span className="text-red-200 text-sm font-medium">Спешна ВиК помощ</span>
                </div>

                <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
                    Имате авария?
                    <br />
                    <span className="text-orange">Обадете се сега — 24/7</span>
                </h2>

                <p className="text-white/70 text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
                    Не чакайте проблемът да се задълбочи. Нашият екип е готов да помогне по всяко време на денонощието.
                </p>

                {/* Phone number */}
                <a
                    href="tel:+359988220674"
                    className="inline-flex items-center gap-3 text-white text-3xl sm:text-4xl lg:text-5xl font-[family-name:var(--font-heading)] font-bold hover:text-orange transition-colors duration-300 mb-10 group"
                >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-orange rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-orange transition-colors duration-300 animate-pulse-glow">
                        <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                    </div>
                    +359 98 822 0674
                </a>

                {/* Secondary CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="tel:+359988220674"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange-hover text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-orange/30 active:scale-95"
                    >
                        📞 Обади се сега
                    </a>
                    <Link
                        href="/kontakti"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white hover:bg-white/10 font-semibold px-10 py-4 rounded-2xl text-lg transition-all duration-300 hover:border-white/60 active:scale-95"
                    >
                        ✉️ Изпрати запитване
                    </Link>
                </div>
            </div>
        </section>
    );
}
