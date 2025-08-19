import HeroSection from "./components/client/HeroSection";
import PhoneMockup from "./components/client/PhoneMockup";
import { Metadata } from "next";
import Footer from "./components/footer";
import Navigation from "./components/client/Navigation";
import ProblemSection from "./components/sections/ProblemSection";
import SolutionSection from "./components/sections/SolutionSection";
import HowItWorksSection from "./components/sections/HowItWorksSection";
import CTASection from "./components/sections/CTASection";

// TODO: update SEO Metadata
export const metadata: Metadata = {
  title:
    "OnlyEat - Автоматизація кухні з штучним інтелектом | Персоналізоване меню та доставка в 1 клік",
  description:
    "OnlyEat створює персоналізоване меню та замовляє всі продукти одним кліком. Забудьте про кухонну рутину назавжди. Більше часу для важливого, менше стресу на кухні. Безкоштовний ранній доступ.",
  keywords: [
    "автоматизація кухні",
    "штучний інтелект",
    "персоналізоване меню",
    "доставка продуктів",
    "планування меню",
    "кулінарний помічник",
    "OnlyEat",
    "умная кухня",
    "AI кухня",
    "готування їжі",
  ],
  authors: [{ name: "OnlyEat Team" }],
  creator: "OnlyEat",
  publisher: "OnlyEat",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "OnlyEat - Революція в автоматизації кухні",
    description:
      "Штучний інтелект, який створює персоналізоване меню та замовляє продукти автоматично. Забудьте про кухонну рутину назавжди.",
    url: "https://onlyeat.com",
    siteName: "OnlyEat",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OnlyEat - Автоматизація кухні з ШІ",
      },
    ],
    locale: "uk_UA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OnlyEat - Автоматизація кухні з штучним інтелектом",
    description:
      "Персоналізоване меню та доставка в 1 клік. Безкоштовний ранній доступ.",
    images: ["/og-image.jpg"],
    creator: "@onlyeat",
  },
  alternates: {
    canonical: "https://onlyeat.com",
    languages: {
      "uk-UA": "https://onlyeat.com",
      "en-US": "https://onlyeat.com/en",
      "ru-RU": "https://onlyeat.com/ru",
    },
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-black to-purple-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.1)_0%,transparent_50%)] animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping delay-500"></div>
      </div>

      {/* Client-side Nav */}
      <Navigation />

      <section className="relative z-100 min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <PhoneMockup />
      </section>

      {/* Server-side sections*/}
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <CTASection />
      <Footer />
    </main>
  );
}
