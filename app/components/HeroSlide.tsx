"use client";

interface HeroSlideProps {
  image: string;
  title: string;
  subtitle: string;
  position: number; // -1 = left, 0 = current, 1 = right
}

export default function HeroSlide({
  image,
  title,
  subtitle,
  position,
}: HeroSlideProps) {
  return (
    <div
      className="absolute inset-0 transition-transform duration-700 ease-in-out"
      style={{ transform: `translateX(${position * 100}%)` }}
    >
      {/* Background Image */}
      <img src={image} alt={title} className="w-full h-[500px] object-cover " />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/50"></div>

      {/* Animated Text */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-4">
        <h1
          className={`text-4xl md:text-5xl font-bold transition-opacity duration-1000 ease-out ${
            position === 0
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {title}
        </h1>
        <p
          className={`text-lg md:text-2xl mt-2 transition-opacity duration-1000 ease-out ${
            position === 0
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}
