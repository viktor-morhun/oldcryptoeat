import HowItWorksCards from "../HowItWorksCards";

export default function HowItWorksSection() {
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-black text-white mb-8">
            Як це{" "}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              працює
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Чотири простих кроки до повної автоматизації вашої кухні
          </p>
        </div>

        <HowItWorksCards />

        <div className="mt-20 flex justify-center">
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 sm:px-8 py-6">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-white text-sm">Налаштування: 5 хв</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/20"></div>
            <div className="sm:hidden w-full h-px bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-white text-sm">
                Планування: автоматично
              </span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/20"></div>
            <div className="sm:hidden w-full h-px bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-white text-sm">Замовлення: 1 клік</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
