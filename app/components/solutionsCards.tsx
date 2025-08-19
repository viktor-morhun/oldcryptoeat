import SolutionCard from "./SolutionCard";

const features = [
  {
    title: "Персоналізований планувальник меню",
    desc: "ШІ аналізує ваші вподобання, дієтичні обмеження та сезонність, створюючи ідеальне меню на тиждень",
    gradient: "from-emerald-500 to-teal-500",
    imageUrl: "/slide1.png",
  },
  {
    title: "Розумний кошик та доставка в 1 клік",
    desc: "Автоматично створюємо список покупок та замовляємо з найкращих супермаркетів за оптимальними цінами",
    gradient: "from-blue-500 to-cyan-500",
    imageUrl: "/slide2.png",
  },
  {
    title: "Інтерактивний ШІ-помічник",
    desc: "Отримуйте поради з готування, адаптацію рецептів та відповіді на кулінарні питання в реальному часі",
    gradient: "from-purple-500 to-pink-500",
    imageUrl: "/slide3.png",
  },
];

export default function SolutionsCards() {
  return (
    <>
      {/* прибрати */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <SolutionCard key={index} {...feature} index={index} />
        ))}
      </div>

      {/* додати паралакс */}
      <div className="lg:hidden space-y-8">
        {features.map((feature, index) => (
          <SolutionCard key={index} {...feature} index={index} />
        ))}
      </div>
    </>
  );
}
