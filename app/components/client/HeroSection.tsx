"use client";



export default function HeroSection() {
  return (
    <div className="max-w-5xl mx-auto text-center relative">
      <div className="inline-flex items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium mb-8 backdrop-blur-sm animate-pulse">
        🚀 Раннє бета-тестування доступне зараз
      </div>

      <h1
        className="text-5xl sm:text-6xl lg:text-5xl font-black text-white mb-8 leading-tight"
      >
        Забудьте про{" "}
        <span className="relative">
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent animate-gradient">
            кухонну рутину
          </span>
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-lg blur opacity-30 animate-pulse xl:hidd"></div>
        </span>
      </h1>

      <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
        OnlyEat створює персоналізоване меню та замовляє всі продукти одним
        кліком.
        <br className="hidden sm:block" />
        <span className="text-emerald-400 font-semibold">
          Більше часу для важливого, менше стресу на кухні.
        </span>
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
        <a
          href="#signup-form"
          className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/25"
        >
          <span className="relative z-10 flex items-center space-x-2">
            <span>Отримати 3 місяці безкоштовно</span>
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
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
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
        </a>

        <button className="px-8 py-4 text-white border-2 border-white/20 rounded-xl font-semibold hover:bg-white/10 hover:border-white/40 transition-all duration-300">
          Дивитися демо
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-2xl mx-auto text-center">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
          <div className="text-2xl font-bold text-emerald-400">50K+</div>
          <div className="text-sm text-gray-400">Рецептів</div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
          <div className="text-2xl font-bold text-blue-400">98%</div>
          <div className="text-sm text-gray-400">Задоволених</div>
        </div>
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 col-span-2 md:col-span-1">
          <div className="text-2xl font-bold text-purple-400">5 хв</div>
          <div className="text-sm text-gray-400">Щотижня</div>
        </div>
      </div>
    </div>
  );
}

