'use client';

import { useState } from 'react';

export default function CTAForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name && phone) {
      try {
        const response = await fetch('/api/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, email, phone }),
        });

        const data = await response.json();

        if (response.ok) {
          setIsSubmitted(true);
          console.log('Form submitted successfully:', data);
        } else {
          console.error('Submission error:', data.error);
          alert('Помилка: ' + data.error);
        }
      } catch (error) {
        console.error('Network error:', error);
        alert('Мережева помилка. Спробуйте пізніше.');
      }
    }
  };

  return (
    <div id="signup-form" className="max-w-lg mx-auto">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-500">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-white mb-2">
            Безкоштовний ранній доступ
          </h3>
          <p className="text-emerald-200 text-sm">
            Приєднуйтесь до революції кухонної автоматизації
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isSubmitted ? (
            <>
              <div className="relative">
                <input
                  id="name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше ім'я"
                  required
                  className="w-full px-6 py-4 bg-white/20 border border-white/30 rounded-2xl text-white placeholder-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-transparent backdrop-blur-sm transition-all duration-300 focus:bg-white/30"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-2xl blur opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              <div className="relative">
                <input
                  id="phone-input"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Номер телефону"
                  required
                  className="w-full px-6 py-4 bg-white/20 border border-white/30 rounded-2xl text-white placeholder-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-transparent backdrop-blur-sm transition-all duration-300 focus:bg-white/30"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-2xl blur opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              <div className="relative">
                <input
                  id="email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ваша електронна пошта"
                  required
                  className="w-full px-6 py-4 bg-white/20 border border-white/30 rounded-2xl text-white placeholder-gray-300 focus:ring-2 focus:ring-emerald-400 focus:border-transparent backdrop-blur-sm transition-all duration-300 focus:bg-white/30"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-2xl blur opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>

              <button
                type="submit"
                className="group relative w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 text-white py-4 px-8 rounded-2xl font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/25"
              >
                <span className="relative z-10 flex items-center justify-center space-x-3">
                  <span>🚀 Отримати 3 місяці безкоштовно</span>
                  <svg
                    className="w-6 h-6 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>

                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </button>
            </>
          ) : (
            <div className="text-center py-8 animate-fade-in">
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-green-400 rounded-full flex items-center justify-center mx-auto ">
                  <svg
                    className="w-12 h-12 text-white animate-scale-in"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                </div>
                <div className="absolute top-4 right-1/4 transform translate-x-4">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping delay-300"></div>
                </div>
                <div className="absolute top-4 left-1/4 transform -translate-x-4">
                  <div className="w-1 h-1 bg-purple-400 rounded-full animate-ping delay-500"></div>
                </div>
              </div>

              <h3 className="text-3xl font-bold text-white mb-4 animate-slide-up">
                🎉 Дякуємо, {name}!
              </h3>
              <p className="text-emerald-200 text-lg mb-6 animate-slide-up delay-100">
                Ви успішно приєдналися до OnlyEat!
              </p>
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 animate-slide-up delay-200">
                <p className="text-emerald-300 text-sm leading-relaxed">
                  📧 Перевірте вашу пошту{" "}
                  <span className="font-semibold text-emerald-200">
                    {email}
                  </span>
                  <br />
                  📱 Ми також зв&apos;яжемося з вами за номером{" "}
                  <span className="font-semibold text-emerald-200">
                    {phone}
                  </span>
                  <br />
                  🎁 Ви отримаєте доступ до бета-версії одними з перших
                  <br />⏰ Очікуйте на лист протягом 24 годин
                </p>
              </div>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                }}
                className="mt-6 text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors duration-300 underline"
              >
                Підписати іншу адресу
              </button>
            </div>
          )}
        </form>

        <div className="mt-6 flex items-center justify-center space-x-6 text-sm text-gray-300">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>Ніякого спаму</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span>Безпечні дані</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <span>Легке скасування</span>
          </div>
        </div>
      </div>
    </div>
  );
}
