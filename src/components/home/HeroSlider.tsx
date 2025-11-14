import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const slides = [
  {
    image: hero1,
    title: "Office Air Conditioning Solutions",
    subtitle: "Energy-efficient cooling systems for your workplace",
    cta: "Explore ACs",
    link: "/category/air-conditioner",
    
  },
  {
    image: hero2,
    title: "Secure Office Storage",
    subtitle: "Premium lockers for employee safety and convenience",
    cta: "View Lockers",
    link: "/category/office-locker",
  },
  {
    image: hero3,
    title: "Smart Office Products",
    subtitle: "Modern electronics for productive workspaces",
    cta: "Shop Now",
    link: "/",
  },
];

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[500px] lg:h-[600px] overflow-hidden rounded-2xl">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl text-white animate-fade-in">
                <h1 className="text-4xl lg:text-6xl font-bold mb-4">
                  {slide.title}
                </h1>
                <p className="text-xl lg:text-2xl mb-8 text-white/90">
                  {slide.subtitle}
                </p>
                <Link 
                key={slide.title}
                to={slide.link}>
                  <Button
                
                    size="lg"
                    className="bg-white from-blue-500 via-purple-500 to-pink-500 text-black hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300"
                  >
                    {slide.cta}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      {/* <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2  p-2 rounded-full bg-white/30 transition-colors hover:glass-card"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2  p-2 rounded-full bg-white/30 transition-colors hover:glass-card"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button> */}

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? "bg-white w-8"
                : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
