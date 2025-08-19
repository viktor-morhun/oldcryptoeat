export default function ProblemSection() {
  return (
    <section className="relative py-32 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(239,68,68,0.1)_0%,transparent_50%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-6xl font-black text-white mb-6">
            Кухонна рутина забирає{" "}
            <span className="text-red-400 relative">
              надто багато життя?
              <div className="absolute inset-0 bg-red-500/20 blur-xl animate-pulse"></div>
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Щодня мільйони людей втрачають години на планування, покупки та
            готування. А якби це все робилося автоматично?
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: "⏰",
              title: "Що готувати сьогодні?",
              desc: "Щодня витрачаєте години на вибір страв та складання меню?",
              color: "from-red-500 to-orange-500",
              delay: "delay-0",
            },
            {
              icon: "🛒",
              title: "Знову в магазин?",
              desc: "Втомилися від постійних походів по супермаркетах та черг?",
              color: "from-orange-500 to-yellow-500",
              delay: "delay-100",
            },
            {
              icon: "🗑️",
              title: "Продукти псуються?",
              desc: "Купуєте зайве і викидаєте непотрібне через неправильне планування?",
              color: "from-yellow-500 to-amber-500",
              delay: "delay-200",
            },
            {
              icon: "😴",
              title: "Одне і те ж?",
              desc: "Набридло готувати одні й ті ж страви через брак натхнення?",
              color: "from-purple-500 to-pink-500",
              delay: "delay-300",
            },
          ].map((item, index) => (
            <div key={index} className={`group ${item.delay}`}>
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-500`}
                ></div>

                <div className="relative z-10">
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-4 md:space-x-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-8 py-6">
            <div className="text-center">
              <div className="md:text-3xl text-2xl font-bold text-red-400">
                2.5 год
              </div>
              <div className="text-sm text-gray-400">щодня на їжу</div>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-center w-[90px]">
              <div className="md:text-3xl text-2xl font-bold text-orange-400">
                30%
              </div>
              <div className="text-sm text-gray-400">
                продуктів викидається
              </div>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-center">
              <div className="md:text-3xl text-2xl font-bold text-yellow-400">
                ₴3200
              </div>
              <div className="text-sm text-gray-400">щомісяця на марне</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
