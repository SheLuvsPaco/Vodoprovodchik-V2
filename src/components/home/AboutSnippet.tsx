import Image from "next/image";
import Link from "next/link";

export default function AboutSnippet() {
    return (
        <section className="py-20 lg:py-28 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image Side */}
                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/images/owner.png"
                                alt="Собственик на ВиК Услуги Варна"
                                width={600}
                                height={600}
                                className="object-cover w-full h-[400px] lg:h-[500px]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
                        </div>

                        {/* Experience badge */}
                        <div className="absolute -bottom-6 -right-6 bg-orange text-white rounded-2xl p-6 shadow-xl hidden sm:block">
                            <div className="font-[family-name:var(--font-heading)] text-4xl font-bold">10+</div>
                            <div className="text-sm text-white/90">Години<br />опит</div>
                        </div>

                        {/* Decorative accent */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-orange/30 rounded-2xl hidden lg:block" />
                    </div>

                    {/* Text Side */}
                    <div>
                        <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                            За нас
                        </span>
                        <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl font-bold text-navy mb-6 leading-tight">
                            Вашият надежден ВиК партньор във Варна
                        </h2>
                        <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                            Ние сме малък, но опитен екип от лицензирани ВиК специалисти, посветени на това да предоставяме бързи, качествени и достъпни услуги на домакинствата във Варна.
                        </p>
                        <p className="text-gray-500 leading-relaxed mb-8">
                            Знаем, че ВиК проблемите не чакат. Затова сме на разположение денонощно, с всичко необходимо, за да решим проблема ви на място. Честност, професионализъм и уважение към клиента — това са нашите ценности.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 mb-8">
                            {[
                                { value: "500+", label: "Клиента" },
                                { value: "24/7", label: "На линия" },
                                { value: "100%", label: "Гаранция" },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center sm:text-left">
                                    <div className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-bold text-navy">
                                        {stat.value}
                                    </div>
                                    <div className="text-gray-400 text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        <Link
                            href="/za-nas"
                            className="inline-flex items-center gap-2 text-orange hover:text-orange-hover font-semibold text-lg transition-colors duration-300 group"
                        >
                            Научете повече за нас
                            <svg
                                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
