import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-navy-dark text-white">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-orange rounded-xl flex items-center justify-center font-bold text-white text-sm font-[family-name:var(--font-heading)]">
                                ВиК
                            </div>
                            <div>
                                <span className="font-[family-name:var(--font-heading)] font-bold text-lg text-white">
                                    ВиК Услуги
                                </span>
                                <span className="block text-xs text-white/60">Варна</span>
                            </div>
                        </div>
                        <p className="text-white/60 text-sm leading-relaxed">
                            Бърза и надеждна ВиК помощ във Варна. Лицензирани майстори, честни цени, гаранция за всяка работа.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-[family-name:var(--font-heading)] font-semibold text-lg mb-4">
                            Навигация
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { href: "/", label: "Начало" },
                                { href: "/uslugi", label: "Услуги" },
                                { href: "/za-nas", label: "За нас" },
                                { href: "/kontakti", label: "Контакти" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/60 hover:text-orange transition-colors text-sm flex items-center gap-2"
                                    >
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                        </svg>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-[family-name:var(--font-heading)] font-semibold text-lg mb-4">
                            Услуги
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { href: "/uslugi/avarijna-pomosht", label: "Аварийна помощ" },
                                { href: "/uslugi/zapushvaniya", label: "Отпушване на канали" },
                                { href: "/uslugi/smyana-na-trabi", label: "Смяна на тръби" },
                                { href: "/uslugi/montazh-na-sanitariya", label: "Монтаж на санитария" },
                                { href: "/uslugi/vik-remonti", label: "ВиК ремонти" },
                                { href: "/uslugi/proverka-na-instalatsii", label: "Проверка на инсталации" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/60 hover:text-orange transition-colors text-sm flex items-center gap-2"
                                    >
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                        </svg>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-[family-name:var(--font-heading)] font-semibold text-lg mb-4">
                            Контакти
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <div>
                                    <a href="tel:+359988220674" className="text-white hover:text-orange transition-colors font-medium">
                                        +359 98 822 0674
                                    </a>
                                    <p className="text-white/40 text-xs mt-0.5">24/7 за спешни случаи</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <div>
                                    <p className="text-white/80 text-sm">гр. Варна, България</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-orange mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <div>
                                    <p className="text-white/80 text-sm">Пон–Нед: 00:00 – 24:00</p>
                                    <p className="text-white/40 text-xs mt-0.5">Работим без почивен ден</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-white/40 text-sm">
                            © {new Date().getFullYear()} ВиК Услуги Варна. Всички права запазени.
                        </p>
                        <p className="text-white/30 text-xs">
                            Обслужваме цяла Варна и околността
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
