export default function WhyUsSection() {
    const reasons = [
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: "Реагираме бързо",
            description: "Нашият екип е при вас до 60 минути. Знаем, че при авария всяка минута е важна.",
            highlight: "до 60 мин",
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: "Качествени материали",
            description: "Използваме само доказани марки и материали. Гаранция за всяка извършена работа.",
            highlight: "+ гаранция",
        },
        {
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
            ),
            title: "Честни цени",
            description: "Без скрити такси, без изненади. Получавате ясна оценка преди началото на работата.",
            highlight: "без скрити такси",
        },
    ];

    return (
        <section className="py-20 lg:py-28 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                        Защо да изберете нас
                    </span>
                    <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
                        Доверете се на опита
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                        Над 10 години опит във ВиК услугите. Стотици доволни клиенти във Варна.
                    </p>
                    <div className="section-divider mx-auto mt-6" />
                </div>

                {/* Reasons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
                    {reasons.map((reason, index) => (
                        <div
                            key={index}
                            className="card-hover bg-white rounded-2xl p-8 text-center relative overflow-hidden group"
                        >
                            {/* Top accent bar */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange to-navy transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                            {/* Icon */}
                            <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center mx-auto mb-6 text-navy group-hover:bg-orange group-hover:text-white transition-all duration-300">
                                {reason.icon}
                            </div>

                            {/* Title */}
                            <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-navy mb-3">
                                {reason.title}
                            </h3>

                            {/* Highlight */}
                            <span className="inline-block bg-orange/10 text-orange text-sm font-semibold px-3 py-1 rounded-full mb-4">
                                {reason.highlight}
                            </span>

                            {/* Description */}
                            <p className="text-gray-500 leading-relaxed">
                                {reason.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
