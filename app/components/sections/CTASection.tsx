import CTAForm from "../client/CTAForm";
import SocialProof from "../socialProof";

export default function CTASection() {
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-black to-purple-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.3)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(147,51,234,0.2)_0%,transparent_50%)]"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-emerald-400 rounded-full animate-ping opacity-60"></div>
        <div className="absolute top-3/4 right-1/4 w-2 h-2 bg-purple-400 rounded-full animate-ping delay-1000 opacity-60"></div>
        <div className="absolute top-1/2 left-3/4 w-3 h-3 bg-blue-400 rounded-full animate-ping delay-500 opacity-60"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center px-6 py-3 bg-white/10 border border-white/20 rounded-full text-white text-sm font-medium mb-8 backdrop-blur-sm">
          🎉 Обмежена пропозиція - тільки для перших 1000 користувачів
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight">
          Готові позбутися{" "}
          <span className="relative">
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              кухонної рутини
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-red-400 blur-2xl opacity-40 animate-pulse"></div>
          </span>{" "}
          назавжди?
        </h2>

        <p className="text-xl sm:text-2xl text-emerald-100 mb-12 max-w-4xl mx-auto leading-relaxed">
          Станьте одними з перших користувачів OnlyEat та отримайте{" "}
          <span className="text-yellow-400 font-bold">
            3 місяці преміум-доступу безкоштовно
          </span>
        </p>
        <CTAForm />
        <SocialProof />
      </div>
    </section>
  );
}
