import SolutionsCards from "../solutionsCards";

export default function SolutionSection() {
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950 to-black"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(16,185,129,0.15)_0%,transparent_50%)] animate-pulse"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium mb-8 backdrop-blur-sm">
            ⚡ Powered by AI
          </div>

          <h2 className="text-5xl sm:text-7xl font-black text-white mb-8">
            OnlyEat повертає вам{" "}
            <span className="relative">
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                час та радість
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 blur-2xl opacity-30 animate-pulse"></div>
            </span>{" "}
            від їжі
          </h2>

          <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-16">
            Штучний інтелект нового покоління, який розуміє ваші вподобання та
            автоматизує всю кухонну рутину
          </p>
        </div>

        <SolutionsCards />

        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-8 py-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white font-medium">OpenAI GPT-4</span>
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-white font-medium">Real-time API</span>
            </div>
            <div className="w-px h-6 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-white font-medium">Machine Learning</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
