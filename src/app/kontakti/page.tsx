"use client";

import { useState } from "react";
import type { Metadata } from "next";

// Note: metadata must be in a separate file or we use a different pattern for client components
// For this prototype, we'll handle it inline since the form needs client interactivity

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        message: "",
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
        setFormData({ name: "", phone: "", message: "" });
    };

    return (
        <>
            {/* Hero */}
            <section className="relative bg-navy pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy-dark via-navy to-navy-light opacity-90" />
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block text-orange font-semibold text-sm uppercase tracking-wider mb-3">
                        Свържете се с нас
                    </span>
                    <h1 className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
                        Контакти
                    </h1>
                    <p className="text-white/70 text-lg max-w-2xl mx-auto">
                        Имате въпрос или нужда от помощ? Не се колебайте да се свържете с нас. Ще отговорим възможно най-бързо.
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 lg:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
                        {/* Contact Form */}
                        <div className="lg:col-span-3">
                            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-navy mb-2">
                                Изпратете запитване
                            </h2>
                            <p className="text-gray-500 mb-8">
                                Попълнете формата и ще ви се обадим до 30 минути.
                            </p>

                            {isSubmitted && (
                                <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-2xl flex items-center gap-3 animate-fade-in-up">
                                    <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <div>
                                        <p className="font-semibold">Запитването е изпратено успешно!</p>
                                        <p className="text-sm text-green-600">Ще се свържем с вас в най-кратък срок.</p>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Name */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-navy mb-2">
                                        Вашето име *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Иван Иванов"
                                        className="w-full px-5 py-4 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/50 focus:border-orange transition-all duration-300 bg-gray-50 hover:bg-white"
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-2">
                                        Телефон *
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="+359 88 888 8888"
                                        className="w-full px-5 py-4 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/50 focus:border-orange transition-all duration-300 bg-gray-50 hover:bg-white"
                                    />
                                </div>

                                {/* Message */}
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-navy mb-2">
                                        Опишете проблема
                                    </label>
                                    <textarea
                                        id="message"
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Напр.: Имам теч в банята, вода капе от тавана..."
                                        className="w-full px-5 py-4 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange/50 focus:border-orange transition-all duration-300 bg-gray-50 hover:bg-white resize-none"
                                    />
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange-hover text-white font-bold px-10 py-4 rounded-xl text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-orange/30 active:scale-95"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                    </svg>
                                    Изпрати запитване
                                </button>
                            </form>
                        </div>

                        {/* Contact Info Sidebar */}
                        <div className="lg:col-span-2">
                            <div className="sticky top-28 space-y-6">
                                {/* Call CTA */}
                                <div className="bg-navy rounded-2xl p-8 text-white">
                                    <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold mb-2">
                                        Предпочитате да звънните?
                                    </h3>
                                    <p className="text-white/70 mb-6 text-sm">
                                        По-бързо е по телефона. Обадете се и ще ви помогнем веднага.
                                    </p>
                                    <a
                                        href="tel:+359988220674"
                                        className="flex items-center gap-3 bg-orange hover:bg-orange-hover text-white font-bold px-6 py-4 rounded-xl transition-all duration-300 justify-center text-lg animate-pulse-glow"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        +359 98 822 0674
                                    </a>
                                </div>

                                {/* Contact Details */}
                                <div className="bg-gray-50 rounded-2xl p-6 space-y-5">
                                    <h4 className="font-[family-name:var(--font-heading)] font-bold text-navy text-lg">
                                        Информация за контакт
                                    </h4>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-navy text-sm">Телефон</p>
                                            <a href="tel:+359988220674" className="text-gray-600 hover:text-orange transition-colors">
                                                +359 98 822 0674
                                            </a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-navy text-sm">Адрес</p>
                                            <p className="text-gray-600">гр. Варна, България</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-orange/10 rounded-xl flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-navy text-sm">Работно време</p>
                                            <p className="text-gray-600">Пон – Нед: 00:00 – 24:00</p>
                                            <p className="text-orange text-sm font-medium">24/7 за спешни случаи</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Trust Signals */}
                                <div className="bg-gray-50 rounded-2xl p-6">
                                    <h4 className="font-[family-name:var(--font-heading)] font-bold text-navy mb-4">
                                        Нашите гаранции
                                    </h4>
                                    <ul className="space-y-3">
                                        {[
                                            { icon: "✅", text: "Лицензирани специалисти" },
                                            { icon: "⏱", text: "Реакция до 60 минути" },
                                            { icon: "💰", text: "Без скрити такси" },
                                            { icon: "🛡", text: "Гаранция за работата" },
                                            { icon: "🔧", text: "Качествени материали" },
                                        ].map((item) => (
                                            <li key={item.text} className="flex items-center gap-3 text-gray-600">
                                                <span className="text-lg">{item.icon}</span>
                                                <span className="text-sm">{item.text}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
