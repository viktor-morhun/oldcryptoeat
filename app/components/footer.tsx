export default function Footer() {
  return (
    <footer className="relative bg-black py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <div className="text-2xl font-bold text-white mb-4">OnlyEat</div>
          <p className="text-gray-400 mb-8">Революція в автоматизації кухні</p>

          <div className="flex justify-center space-x-8 text-gray-400 text-sm">
            <span className="hover:text-white cursor-pointer transition-colors">
              Політика конфіденційності
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              Умови використання
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              Контакти
            </span>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 text-gray-500 text-sm">
            © 2025 OnlyEat. Всі права захищені.
          </div>
        </div>
      </div>
    </footer>
  );
}
