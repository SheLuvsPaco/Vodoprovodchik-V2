import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "За нас — ВиК Услуги Варна",
    description: "Научете повече за нашия екип от лицензирани ВиК специалисти. Над 10 години опит в обслужването на Варна.",
};

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-navy-light opacity-90" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                        За нас
                    </span>
                    <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                        Познайте нашия екип
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Зад всяка успешно свършена работа стои екип от отдадени професионалисти.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-20 lg:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                        {/* Image */}
                        <div className="relative">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/images/owner.png"
                                    alt="Собственик на ВиК Услуги Варна"
                                    width={600}
                                    height={700}
                                    className="object-cover w-full h-[500px] lg:h-[600px]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent" />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-orange text-white rounded-2xl p-6 shadow-xl hidden sm:block">
                                <div className="font-[family-name:var(--font-heading)] text-4xl font-bold">10+</div>
                                <div className="text-sm text-white/90">Години<br />опит</div>
                            </div>
                            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-orange/30 rounded-2xl hidden lg:block" />
                        </div>

                        {/* Text */}
                        <div>
                            <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                                Нашата история
                            </span>
                            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-navy mb-6 leading-tight">
                                От майстор до доверен ВиК партньор
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                Започнахме като малка работилница с един майстор и голямо желание да помагаме. Днес сме екип от опитни лицензирани специалисти, които обслужват стотици домакинства във Варна.
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                Нашата мисия е проста — да предоставяме бързи, качествени и достъпни ВиК услуги, на които можете да разчитате. Всеки клиент е важен за нас, независимо дали става въпрос за малък ремонт или спешна авария.
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-8">
                                Ние вярваме в честността и прозрачността. Затова винаги казваме точната цена преди да започнем работа, без скрити такси и изненади. Вашето доверие е нашият най-ценен актив.
                            </p>

                            <div className="section-divider mb-8" />

                            {/* Values */}
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: "🤝", value: "Честност" },
                                    { icon: "⚡", value: "Бързина" },
                                    { icon: "🏆", value: "Качество" },
                                    { icon: "💪", value: "Надеждност" },
                                ].map((item) => (
                                    <div key={item.value} className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                                        <span className="text-2xl">{item.icon}</span>
                                        <span className="font-semibold text-navy">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-navy">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "10+", label: "Години опит" },
                            { value: "500+", label: "Доволни клиенти" },
                            { value: "24/7", label: "На линия" },
                            { value: "60", label: "Минути реакция" },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center">
                                <div className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl font-bold text-orange mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-white/60 text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What sets us apart */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                            Какво ни отличава
                        </span>
                        <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-navy mb-4">
                            Повече от просто водопроводчици
                        </h2>
                        <div className="section-divider mx-auto mt-6" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
                        {[
                            {
                                icon: (
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                ),
                                title: "Лицензирани и застраховани",
                                desc: "Работим с всички необходими лицензи и застраховки. Вашето спокойствие е наш приоритет.",
                            },
                            {
                                icon: (
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                ),
                                title: "Пунктуални и надеждни",
                                desc: "Уважаваме времето ви. Пристигаме когато сме обещали, готови за работа.",
                            },
                            {
                                icon: (
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                ),
                                title: "С грижа за детайла",
                                desc: "Почистваме след себе си, обясняваме какво сме направили и даваме съвети за предотвратяване на бъдещи проблеми.",
                            },
                        ].map((item, index) => (
                            <div key={index} className="card-hover bg-white rounded-2xl p-8 text-center group">
                                <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center mx-auto mb-6 text-navy group-hover:bg-orange group-hover:text-white transition-all duration-300">
                                    {item.icon}
                                </div>
                                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-navy mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-navy mb-4">
                        Готови ли сте да работим заедно?
                    </h2>
                    <p className="text-gray-500 text-lg mb-8">
                        Свържете се с нас за безплатна консултация. Нашият екип очаква вашето обаждане.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="tel:+359988220674"
                            className="inline-flex items-center gap-2 bg-orange hover:bg-orange-hover text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-orange/30 active:scale-95"
                        >
                            📞 Обади се сега
                        </a>
                        <Link
                            href="/kontakti"
                            className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold px-8 py-4 rounded-2xl text-lg transition-all duration-300"
                        >
                            ✉️ Изпрати запитване
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
