

import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sections = [
  {
    title: "🔐 Security Solutions",
    products: [
      {
        name: "Safe Lockers",
        url: "https://i.pinimg.com/1200x/90/92/61/909261d5e385a49a239dfc7abd326d26.jpg",
        path: "/category/safe-lockers",
      },
      {
        name: "Filing Cabinets",
        url: "https://i.pinimg.com/1200x/98/d8/c0/98d8c006119ee2026c5f7763878ed5da.jpg",
        path: "/category/filing-cabinets",
      },
      {
        name: "Mobile Compactors",
        url: "https://i.pinimg.com/736x/60/3c/43/603c432d93f19aa43648987b0db69780.jpg",
        path: "/category/mobile-compactors",
      },
      {
        name: "Key Management Systems",
        url: "https://i.pinimg.com/1200x/66/ff/c1/66ffc1c1855fbba2c8827541b172eb66.jpg",
        path: "/category/key-management",
      },
      {
        name: "Fireproof Safes",
        url: "https://i.pinimg.com/736x/02/65/8e/02658e7869f9d12104de6c343b0cb6fa.jpg",
        path: "/category/fireproof-safes",
      },
    ],
  },
  {
    title: "🖥️ Office Solutions",
    products: [
      {
        name: "Biometric Machines",
        url: "https://i.pinimg.com/736x/e7/6d/dd/e76ddd8c40cccbc8dc19add41e8d693b.jpg",
        path: "/category/biometric-machine",
      },
      {
        name: "Desktop Computers",
        url: "https://i.pinimg.com/1200x/58/e2/c5/58e2c53b7d79153693024543b3461154.jpg",
        path: "/category/desktop",
      },
      {
        name: "Laptops",
        url: "https://i.pinimg.com/736x/67/73/29/677329a6828e967aed71eb2e67c90e6d.jpg",
        path: "/category/laptop",
      },
      {
        name: "Air Conditioner",
        url: "https://i.pinimg.com/1200x/b3/c6/59/b3c659755b0dd11168139ab4bcd9d87a.jpg",
        path: "/category/air-conditioner",
      },
      {
        name: "Projectors",
        url: "https://i.pinimg.com/736x/21/73/ca/2173ca306f67708c5b83922b613ac723.jpg",
        path: "/category/projector",
      },
      {
        name: "Conference Setup",
        url: "https://i.pinimg.com/736x/f4/50/f0/f450f0494f5c15c64ce88a67b25c6c64.jpg",
        path: "/category/conference-setup",
      },
      {
        name: "Boom Barriers",
        url: "https://i.pinimg.com/736x/72/fc/a7/72fca72d6dd3bb61168ed39f244f8bfd.jpg",
        path: "/category/boom-barrier",
      },
    ],
  },
  {
    title: "🏢 Office Utility",
    products: [
      {
        name: "Office Printers",
        url: "https://i.pinimg.com/736x/cf/a4/94/cfa49441432d3782c54330f3f0a076fb.jpg",
        path: "/category/printer",
      },
      {
        name: "Photocopiers",
        url: "https://i.pinimg.com/736x/60/9a/18/609a18f71e22e009879358829659c4e0.jpg",
        path: "/category/photocopier",
      },
      {
        name: "Refrigerators",
        url: "https://i.pinimg.com/1200x/01/05/51/010551b4af59f0ba959ba0b607e2db47.jpg",
        path: "/category/refrigerator",
      },
      {
        name: "Coffee Machines",
        url: "https://i.pinimg.com/1200x/91/61/f6/9161f63d6b9692064a183be5dac868b8.jpg",
        path: "/category/coffee-machine",
      },
      {
        name: "Water Dispensers",
        url: "https://i.pinimg.com/736x/14/43/7e/14437ede0e822363fbb760aa627ba08f.jpg",
        path: "/category/water-dispenser",
      },
      {
        name: "safety devices",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPCnajJhSqYI4hMKC8E-aeHFWgtoFUV9WK1qhw0pvoYU0hjGOG",
        path: "/category/office-accessories",
      },
      {
        name: "Crusader Lite",
        url: "https://i.pinimg.com/1200x/e2/52/93/e25293c3d6c12d55f0de38f2a82fbffc.jpg",
        path: "/Crusader-Lite",
      },
    ],
  },
];
//Crusader Lite
export const CategoryTabs = () => {
  const scrollRefs = useRef([]);
  const [scrollState, setScrollState] = useState(
    sections.map(() => ({ canScrollLeft: false, canScrollRight: true }))
  );

  const checkScroll = (index) => {
    const el = scrollRefs.current[index];
    if (!el) return;
    setScrollState((prev) =>
      prev.map((state, i) =>
        i === index
          ? {
              canScrollLeft: el.scrollLeft > 10,
              canScrollRight:
                el.scrollLeft + el.clientWidth < el.scrollWidth - 10,
            }
          : state
      )
    );
  };

  const scrollLeft = (index) => {
    const el = scrollRefs.current[index];
    if (!el) return;
    el.scrollBy({ left: -400, behavior: "smooth" });
  };

  const scrollRight = (index) => {
    const el = scrollRefs.current[index];
    if (!el) return;
    el.scrollBy({ left: 400, behavior: "smooth" });
  };

  useEffect(() => {
    sections.forEach((_, index) => checkScroll(index));
  }, []);

  return (
    <section className="py-16 space-y-16">
      <h2 className="text-4xl font-bold text-center mb-10">
        Browse <span className="text-primary">Office Products</span>
      </h2>

      {sections.map((section, index) => (
        <div key={section.title} className="relative">
          <h3 className="text-2xl font-semibold mb-6 ml-6">{section.title}</h3>

          {/* Left Button */}
          <button
            onClick={() => scrollLeft(index)}
            disabled={!scrollState[index].canScrollLeft}
            className={`absolute left-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow-md transition-all duration-300 ${
              scrollState[index].canScrollLeft
                ? "bg-white hover:bg-primary hover:text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed opacity-60"
            }`}
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Right Button */}

          <button
            onClick={() => scrollRight(index)}
            disabled={!scrollState[index].canScrollRight}
            className={`absolute right-2 top-1/2 -translate-y-1/2 z-10 p-3 rounded-full shadow-md transition-all duration-300 ${
              scrollState[index].canScrollRight
                ? "bg-white hover:bg-primary hover:text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed opacity-60"
            }`}
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={(el) => {
              scrollRefs.current[index] = el;
              if (el) el.addEventListener("scroll", () => checkScroll(index));
            }}
            className="flex overflow-x-auto space-x-8 px-6 scroll-smooth snap-x snap-mandatory hide-scrollbar"
          >
            {section.products.map((product) => (
              <Link
                key={product.name}
                to={product.path}
                className="flex-shrink-0 w-64 h-72 snap-center bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-between text-center p-4 "
              >
                <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                  {product.url ? (
                    <img
                      src={product.url}
                      alt={product.name}
                      className="object-contain w-full h-full"
                    />
                  ) : (
                    <div className="text-gray-400 text-sm">No Image</div>
                  )}
                </div>
                <h4 className="font-semibold text-base text-gray-800 mt-3">
                  {product.name}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};
