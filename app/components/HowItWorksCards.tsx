"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface StepCardProps {
  step: {
    title: string;
    desc: string;
    color: string;
    imageUrl: string;
  };
  isLast: boolean;
  index: number;
  isActive: boolean;
}

function StepCard({ step, isLast, index, isActive }: StepCardProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="relative group">
      {!isLast && (
        <div className="hidden lg:block absolute top-16 -right-4 w-8 h-0.5 bg-gradient-to-r from-white/50 to-transparent"></div>
      )}

      <div
        className={`relative bg-white/5 backdrop-blur-sm border rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105 overflow-hidden flex flex-col h-full min-h-[450px] ${
          isActive && isMobile
            ? `border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.4),inset_0_-2px_0_rgba(16,185,129,0.8)]`
            : "border-white/10"
        }`}
      >
        {/* border glow when active step */}
        <div
          className={`md:hidden absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-b-3xl transition-all duration-500 ${
            isActive
              ? "opacity-100 shadow-[0_0_15px_rgba(16,185,129,0.6)]"
              : "opacity-0"
          }`}
        ></div>

        <div
          className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-20 rounded-3xl blur-xl transition-opacity duration-500`}
        ></div>

        <div className="relative z-10 flex flex-col flex-1">
          <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
            {step.title}
          </h3>

          <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed mb-6 flex-1">
            {step.desc}
          </p>
        </div>

        {/* TODO: переробити */}
        <div className="relative -mx-8 -mb-8 mt-4 z-40">
          <svg
            viewBox="0 0 500 80"
            preserveAspectRatio="none"
            className="w-full h-10"
          >
            <path
              d="M0,40 C100,10 200,70 300,25 C400,80 450,20 500,45 L500,0 L0,0 Z"
              fill="rgba(255, 255, 255, 0.05)"
              className="opacity-80"
            />
          </svg>
        </div>

        <div className="relative h-[200px] -mx-8 -mb-8 overflow-hidden">
          <Image
            src={step.imageUrl}
            alt={step.title}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default function HowItWorksCards() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(
              entry.target.getAttribute("data-step") || "0"
            );
            setActiveStep(index);
          }
        });
      },
      { threshold: 0.6 }
    );

    const cards = containerRef.current?.querySelectorAll("[data-step]");
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      title: "Розкажіть про себе",
      desc: "Вкажіть вподобання, алергії та дієтичні обмеження. ШІ вивчить ваш стиль життя",
      color: "from-emerald-500 to-teal-500",
      imageUrl: "/step1.png",
    },
    {
      title: "Отримайте меню та список покупок",
      desc: "Кожного тижня отримуйте персоналізоване меню з рецептами та готовий список покупок",
      color: "from-blue-500 to-cyan-500",
      imageUrl: "/step2.png",
    },
    {
      title: "Замовте в 1 клік",
      desc: "Підтвердьте список та оберіть час доставки. Ми знайдемо найкращі ціни автоматично",
      color: "from-purple-500 to-pink-500",
      imageUrl: "/step3.png",
    },
    {
      title: "Готуйте із задоволенням",
      desc: "Покрокові рецепти з відео, таймери та підказки зроблять готування легким та приємним",
      color: "from-orange-500 to-red-500",
      imageUrl: "/step4.png",
    },
  ];

  return (
    <div className="relative">
      {/* Progress bar */}
      <div className="md:hidden absolute -left-4 top-0 h-full w-12 flex flex-col items-center">
        <div className="relative h-full w-1 bg-white/20 rounded-full">
          <div
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
            style={{ height: `${((activeStep + 1) / steps.length) * 100}%` }}
          />
        </div>

        {/* numbers */}
        <div className="absolute top-0 h-full flex flex-col justify-between py-8">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                index <= activeStep
                  ? "bg-white text-gray-900"
                  : "bg-white/20 text-white/60"
              }`}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
      {/* TODO: вировнять карточки лево-право */}
      <div
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:ml-0 ml-8 mr-4"
        ref={containerRef}
      >
        {steps.map((step, index) => (
          <div key={index} data-step={index}>
            <StepCard
              step={step}
              isLast={index === steps.length - 1}
              index={index}
              isActive={activeStep === index}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
