"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function PhoneMockup() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    "/show1.png",
    "/show2.png",
    "/show3.png",
    "/show4.png",
    "/show5.png",
    "/show6.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="absolute right-8 top-1/2 transform -translate-y-1/2 hidden xl:block">
      <div className="relative">
        <div className="w-72 h-[600px] bg-gradient-to-b from-gray-900 to-black rounded-[3rem] p-2 shadow-2xl border border-gray-700">
          {/* Phone Screen */}
          <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">
            {/* Dynamic Island */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-6 bg-black rounded-full z-10"></div>

            {/* Screenshot Slider */}
            <div className="relative w-full h-full overflow-hidden rounded-[2.5rem]">
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
                    index === currentSlide
                      ? "translate-x-0"
                      : index < currentSlide
                      ? "-translate-x-full"
                      : "translate-x-full"
                  }`}
                >
                  <Image
                    src={slide}
                    alt={`App screenshot ${index + 1}`}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>

            {/* Slide indicators, mb remove? TODO */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-white scale-125"
                      : "bg-white/50 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="absolute -top-4 -left-4 w-8 h-8 bg-emerald-400 rounded-full animate-bounce opacity-70"></div>
        <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-purple-400 rounded-full animate-bounce delay-300 opacity-70"></div>
      </div>
    </div>
  );
}
