'use client';

export default function Navigation() {
  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-8 py-3">
      <div className="flex items-center space-x-8 text-white/90 text-sm font-medium">
        <span className="text-emerald-400 font-bold">OnlyEat</span>
        <span className="hover:text-emerald-400 cursor-pointer transition-colors">
          Можливості
        </span>
        <span className="hover:text-emerald-400 cursor-pointer transition-colors">
          Ціни
        </span>
        <span className="hover:text-emerald-400 cursor-pointer transition-colors">
          Контакти
        </span>
      </div>
    </nav>
  );
}
