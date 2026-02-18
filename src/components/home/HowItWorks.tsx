export default function HowItWorks() {
    const steps = [
        {
            number: "01",
            title: "Обадете се",
            description: "Свържете се с нас по телефона или чрез формата за контакт. Описвате проблема.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            ),
        },
        {
            number: "02",
            title: "Пристигаме",
            description: "Нашият екип тръгва веднага и е при вас до 60 минути в район Варна.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
        },
        {
            number: "03",
            title: "Решаваме проблема",
            description: "Отстраняваме повредата бързо и ефективно. Гаранция за всяка работа.",
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
    ];

    return (
        <section className="py-20 lg:py-28 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                        Как работим
                    </span>
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
                        Три лесни стъпки
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        Просто и бързо. Без излишна бюрокрация.
                    </p>
                    <div className="section-divider mx-auto mt-6" />
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connector line (desktop) */}
                    <div className="hidden md:block absolute top-24 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-orange via-navy to-orange opacity-20" />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 stagger-children">
                        {steps.map((step, index) => (
                            <div key={index} className="relative text-center group">
                                {/* Step number circle */}
                                <div className="relative mx-auto mb-8">
                                    <div className="w-20 h-20 bg-navy rounded-2xl flex items-center justify-center mx-auto transform rotate-45 group-hover:rotate-0 group-hover:bg-orange transition-all duration-500 shadow-lg">
                                        <div className="transform -rotate-45 group-hover:rotate-0 transition-transform duration-500 text-white">
                                            {step.icon}
                                        </div>
                                    </div>
                                    {/* Step number badge */}
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md">
                                        {step.number}
                                    </div>
                                </div>

                                {/* Arrow between steps (mobile) */}
                                {index < 2 && (
                                    <div className="md:hidden flex justify-center my-2">
                                        <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                        </svg>
                                    </div>
                                )}

                                {/* Title */}
                                <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-navy mb-3">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-500 leading-relaxed max-w-xs mx-auto">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
