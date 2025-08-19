import Image from "next/image";
import Slide1 from "@/public/slide1.png";
import Slide2 from "@/public/slide2.png";
import Slide3 from "@/public/slide3.png";

interface SolutionCardProps {
  title: string;
  desc: string;
  gradient: string;
  imageUrl: string;
  index: number;
}

export default function SolutionCard({
  title,
  desc,
  gradient,
  imageUrl,
  index,
}: SolutionCardProps) {
  return (
    <div className="group relative">
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:shadow-2xl h-full overflow-hidden flex flex-col">
        <div
          className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-20 rounded-3xl blur-xl transition-opacity duration-500`}
        ></div>

        <div className="relative z-10 flex flex-col flex-1">
          <h3 className="text-2xl font-bold text-white mb-4 transition-all duration-300">
            {title}
          </h3>

          <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300 mb-6">
            {desc}
          </p>
        </div>

        {/* TODO: доробити перехід*/}
        <div className="relative -mx-2 -mb-1 -mt-5 -top-4 rotate-180 z-40">
          <svg
            viewBox="0 0 500 80"
            preserveAspectRatio="none"
            className="w-full h-10"
          >
            <path
              d="M0,40 C100,10 200,70 300,25 C400,80 450,20 500,45 L500,0 L0,0 Z"
              fill="rgba(255, 255, 255, 0.75)"
              className="opacity-100"
            />
            <path
              d="M0,50 C150,15 250,85 350,30 C450,75 480,25 500,55 L500,0 L0,0 Z"
              fill="rgba(255, 255, 255, 0.73)"
              className="opacity-100"
            />
          </svg>
        </div>

        <div className="relative h-[350px] overflow-hidden rounded-b-2xl -mx-2 -mt-4">
          <Image
            src={index === 0 ? Slide1 : index === 1 ? Slide2 : Slide3}
            alt={title}
            width={400}
            height={160}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
