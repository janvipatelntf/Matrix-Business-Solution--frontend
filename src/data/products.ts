export interface Product {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  image: string;
  images?: string[];
  videos?: string[];
  category: string;
  brand: string;
  description: string;
  features: string[];
  inStock: boolean;
  catalogPdf?: string;
}

import acImg from "@/assets/product-ac.jpg";
import coolerImg from "@/assets/product-cooler.jpg";
import lockerImg from "@/assets/product-locker.jpg";
import fanImg from "@/assets/product-fan.jpg";
import laptopImg from "@/assets/product-laptop.jpg";
export const producyts: Product[] = [
  // Cooling & Air Appliances - Air Conditioners
  {
    id: "1",
    name: "Daikin Split Inverter AC",
    rating: 4.6,
    reviews: 2847,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "Daikin",
    description: "Energy-efficient split AC with inverter technology for commercial spaces. Features intelligent eye technology and powerful cooling.",
    features: [
      "1.5 Ton capacity - ideal for 150-180 sq ft",
      "5 Star energy rating",
      "Inverter compressor with 10-year warranty",
      "Intelligent eye sensor",
      "PM 2.5 filter and dehumidification",
      "Stabilizer-free operation"
    ],
    inStock: true,
    catalogPdf: "/catalogs/daikin-ac-catalog.pdf"
  },
  {
    id: "2",
    name: "Blue Star 2 Ton Commercial AC",
    rating: 4.5,
    reviews: 1523,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "Blue Star",
    description: "High-performance commercial air conditioner with advanced cooling technology and energy efficiency.",
    features: [
      "2 Ton capacity for larger offices",
      "Copper condenser coil",
      "Anti-bacterial filter",
      "Low noise operation",
      "Auto restart function"
    ],
    inStock: true,
    catalogPdf: "/catalogs/bluestar-ac-catalog.pdf"
  },
  {
    id: "3",
    name: "LG 1 Ton 3 Star Window AC",
    rating: 4.3,
    reviews: 987,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "LG",
    description: "Compact window AC perfect for small offices with efficient cooling.",
    features: [
      "1 Ton capacity",
      "3 Star energy rating",
      "Auto clean function",
      "Low gas detection",
      "Energy efficient"
    ],
    inStock: true,
    catalogPdf: "/catalogs/lg-ac-catalog.pdf"
  },
  {
    id: "4",
    name: "Voltas 1.5 Ton 4 Star Portable AC",
    rating: 4.4,
    reviews: 654,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "Voltas",
    description: "Portable AC unit with easy mobility for flexible cooling solutions.",
    features: [
      "1.5 Ton capacity",
      "4 Star rating",
      "Easy mobility with wheels",
      "Remote control",
      "Sleep mode"
    ],
    inStock: true,
    catalogPdf: "/catalogs/voltas-ac-catalog.pdf"
  },
  {
    id: "5",
    name: "Carrier 3 Ton Central AC System",
    rating: 4.8,
    reviews: 445,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "Carrier",
    description: "High-capacity central AC system for large commercial spaces.",
    features: [
      "3 Ton capacity",
      "Central cooling system",
      "Energy efficient compressor",
      "Smart thermostat compatible",
      "10-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/carrier-ac-catalog.pdf"
  },

  // Air Coolers
  {
    id: "6",
    name: "Voltas 60L Water Cooler Dispenser",
    rating: 4.4,
    reviews: 892,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-cooler",
    brand: "Voltas",
    description: "Commercial water cooler with hot and cold dispensing. Perfect for office environments with high water consumption.",
    features: [
      "60 Liter capacity",
      "Hot & Cold water dispensing",
      "Stainless steel body",
      "Compressor cooling technology",
      "Child safety lock",
      "Energy-efficient operation"
    ],
    inStock: true,
    catalogPdf: "/catalogs/voltas-cooler-catalog.pdf"
  },
  {
    id: "7",
    name: "Symphony 70L Desert Air Cooler",
    rating: 4.5,
    reviews: 1234,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-cooler",
    brand: "Symphony",
    description: "Large capacity desert cooler for industrial and commercial spaces.",
    features: [
      "70 Liter water tank",
      "Powerful air throw",
      "Honeycomb cooling pads",
      "Ice chamber",
      "4-way air deflection"
    ],
    inStock: true,
    catalogPdf: "/catalogs/symphony-cooler-catalog.pdf"
  },
  {
    id: "8",
    name: "Crompton Personal Air Cooler",
    rating: 4.2,
    reviews: 567,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-cooler",
    brand: "Crompton",
    description: "Compact personal cooler for individual workstations.",
    features: [
      "50 Liter capacity",
      "Portable design",
      "Low power consumption",
      "Honeycomb pads",
      "Remote control"
    ],
    inStock: true,
    catalogPdf: "/catalogs/crompton-cooler-catalog.pdf"
  },

  // Ceiling Fans
  {
    id: "9",
    name: "Havells 1200mm Ceiling Fan",
    rating: 4.6,
    reviews: 2134,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "ceiling-fan",
    brand: "Havells",
    description: "Energy-efficient ceiling fan with powerful air delivery. Designed for commercial spaces and large offices.",
    features: [
      "1200mm sweep size",
      "400 RPM high speed",
      "Energy-efficient motor",
      "Anti-dust coating",
      "2-year warranty",
      "Low power consumption"
    ],
    inStock: true,
    catalogPdf: "/catalogs/havells-fan-catalog.pdf"
  },
  {
    id: "10",
    name: "Orient 1400mm Industrial Ceiling Fan",
    rating: 4.7,
    reviews: 1532,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "ceiling-fan",
    brand: "Orient",
    description: "Heavy-duty industrial ceiling fan for large commercial spaces and warehouses.",
    features: [
      "1400mm sweep for large areas",
      "High air delivery",
      "Robust construction",
      "Suitable for high ceilings",
      "3-year motor warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/orient-fan-catalog.pdf"
  },
  {
    id: "11",
    name: "Usha 900mm Table Fan",
    rating: 4.3,
    reviews: 876,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "ceiling-fan",
    brand: "Usha",
    description: "Compact table fan for personal cooling at workstations.",
    features: [
      "900mm size",
      "3-speed settings",
      "Adjustable tilt",
      "Aerodynamic blades",
      "2-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/usha-fan-catalog.pdf"
  },
  {
    id: "12",
    name: "Atomberg 1200mm BLDC Ceiling Fan",
    rating: 4.8,
    reviews: 2341,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "ceiling-fan",
    brand: "Atomberg",
    description: "Super energy-efficient BLDC motor fan with remote control.",
    features: [
      "BLDC motor technology",
      "65% energy saving",
      "Remote control included",
      "Sleep mode",
      "3-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/atomberg-fan-catalog.pdf"
  },

  // Air Purifiers
  {
    id: "13",
    name: "Honeywell Air Purifier for Office",
    rating: 4.8,
    reviews: 1876,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-purifier",
    brand: "Honeywell",
    description: "Professional-grade air purifier with HEPA filter technology for clean and healthy office air.",
    features: [
      "True HEPA filtration",
      "Covers up to 500 sq ft",
      "Removes 99.97% pollutants",
      "3 air cleaning levels",
      "Low noise operation",
      "Filter replacement indicator"
    ],
    inStock: true,
    catalogPdf: "/catalogs/honeywell-purifier-catalog.pdf"
  },
  {
    id: "14",
    name: "Philips AC3256 Air Purifier",
    rating: 4.7,
    reviews: 1234,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-purifier",
    brand: "Philips",
    description: "Advanced air purifier with VitaShield technology and smart sensors.",
    features: [
      "VitaShield IPS technology",
      "Real-time air quality display",
      "Auto mode",
      "Covers 800 sq ft",
      "Sleep mode with dimmed lights"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-purifier-catalog.pdf"
  },
  {
    id: "15",
    name: "Mi Air Purifier 3",
    rating: 4.5,
    reviews: 2876,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-purifier",
    brand: "Mi",
    description: "Smart air purifier with app control and OLED display.",
    features: [
      "True HEPA filter",
      "Smart app control",
      "OLED touch display",
      "360° air intake",
      "Low power consumption"
    ],
    inStock: true,
    catalogPdf: "/catalogs/mi-purifier-catalog.pdf"
  },

  // Office Lockers
  {
    id: "16",
    name: "Godrej 12 Compartment Office Locker",
    rating: 4.7,
    reviews: 1243,
    image: lockerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "office-locker",
    brand: "Godrej",
    description: "Heavy-duty steel locker with 12 compartments for secure employee storage. Perfect for offices and workplaces.",
    features: [
      "12 individual compartments",
      "High-grade cold rolled steel",
      "Individual key locks",
      "Powder-coated finish",
      "Ventilated design",
      "5-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/godrej-locker-catalog.pdf"
  },
  {
    id: "17",
    name: "Wipro 8 Door Metal Storage Locker",
    rating: 4.5,
    reviews: 876,
    image: lockerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "office-locker",
    brand: "Wipro",
    description: "Durable metal locker with 8 compartments, ideal for employee personal storage.",
    features: [
      "8 spacious compartments",
      "Anti-rust coating",
      "Master key option",
      "Easy assembly",
      "Modern design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/wipro-locker-catalog.pdf"
  },

  // Heating & Comfort - Room Heaters
  {
    id: "18",
    name: "Bajaj RX11 2000W Room Heater",
    rating: 4.4,
    reviews: 1567,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "room-heater",
    brand: "Bajaj",
    description: "Powerful halogen room heater with adjustable heat settings.",
    features: [
      "2000W heating power",
      "3 heat settings",
      "Safety tip-over switch",
      "Instant heating",
      "2-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/bajaj-heater-catalog.pdf"
  },
  {
    id: "19",
    name: "Usha FH 3620 Fan Heater",
    rating: 4.3,
    reviews: 987,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "room-heater",
    brand: "Usha",
    description: "Compact fan heater with adjustable thermostat.",
    features: [
      "2000W power",
      "Fan and heat modes",
      "Adjustable thermostat",
      "Overheat protection",
      "Portable design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/usha-heater-catalog.pdf"
  },
  {
    id: "20",
    name: "Havells Oil Filled Radiator 2500W",
    rating: 4.6,
    reviews: 765,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "oil-radiator",
    brand: "Havells",
    description: "Oil-filled radiator heater for safe and efficient room heating.",
    features: [
      "2500W power",
      "11 fins for better heat distribution",
      "Adjustable thermostat",
      "Safety thermal cutout",
      "Silent operation"
    ],
    inStock: true,
    catalogPdf: "/catalogs/havells-radiator-catalog.pdf"
  },

  // Water Heaters
  {
    id: "21",
    name: "Racold 25L Storage Water Heater",
    rating: 4.5,
    reviews: 2134,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "water-heater",
    brand: "Racold",
    description: "High-capacity electric water heater for office washrooms.",
    features: [
      "25 Liter capacity",
      "3000W heating element",
      "Titanium armor tank",
      "8-bar pressure rating",
      "5-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/racold-heater-catalog.pdf"
  },
  {
    id: "22",
    name: "AO Smith 15L Instant Water Heater",
    rating: 4.7,
    reviews: 1456,
    image: "https://i.pinimg.com/736x/df/ac/03/dfac03d4547ee1ca1d55e2e4f79eddaf.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "water-heater",
    brand: "AO Smith",
    description: "Instant water heater with fast heating technology.",
    features: [
      "15 Liter capacity",
      "Instant heating",
      "Blue diamond glass coating",
      "Auto thermal cutoff",
      "7-year tank warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/aosmith-heater-catalog.pdf"
  },

  // Kitchen Electronics - Microwaves
  {
    id: "23",
    name: "IFB 30L Convection Microwave Oven",
    rating: 4.6,
    reviews: 1876,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "microwave",
    brand: "IFB",
    description: "Large capacity convection microwave for office pantry.",
    features: [
      "30 Liter capacity",
      "Convection cooking",
      "101 auto cook menus",
      "Multi-stage cooking",
      "1-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/ifb-microwave-catalog.pdf"
  },
  {
    id: "24",
    name: "LG 28L Charcoal Microwave",
    rating: 4.5,
    reviews: 1234,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "microwave",
    brand: "LG",
    description: "Microwave with charcoal lighting heater for healthier cooking.",
    features: [
      "28 Liter capacity",
      "Charcoal lighting heater",
      "Diet fry technology",
      "Motorized rotisserie",
      "Smart inverter"
    ],
    inStock: true,
    catalogPdf: "/catalogs/lg-microwave-catalog.pdf"
  },

  // Refrigerators
  {
    id: "25",
    name: "Samsung 700L Side by Side Refrigerator",
    rating: 4.8,
    reviews: 987,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "refrigerator",
    brand: "Samsung",
    description: "Large capacity refrigerator for office pantry storage.",
    features: [
      "700 Liter capacity",
      "Digital inverter technology",
      "Twin cooling plus",
      "Water dispenser",
      "10-year warranty on compressor"
    ],
    inStock: true,
    catalogPdf: "/catalogs/samsung-fridge-catalog.pdf"
  },
  {
    id: "26",
    name: "Whirlpool 240L Frost Free Refrigerator",
    rating: 4.4,
    reviews: 1543,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "refrigerator",
    brand: "Whirlpool",
    description: "Mid-size frost-free refrigerator for small office use.",
    features: [
      "240 Liter capacity",
      "Frost-free technology",
      "6th Sense ActiveFresh",
      "3-star rating",
      "1-year comprehensive warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/whirlpool-fridge-catalog.pdf"
  },

  // Coffee Machines
  {
    id: "27",
    name: "Philips Espresso Coffee Machine",
    rating: 4.5,
    reviews: 923,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "coffee-machine",
    brand: "Philips",
    description: "Commercial espresso machine for office pantry with automatic milk frother.",
    features: [
      "15 bar pressure pump",
      "Automatic milk frother",
      "Removable water tank",
      "Cup warmer",
      "Easy cleaning",
      "Compact design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-coffee-catalog.pdf"
  },
  {
    id: "28",
    name: "Nespresso Vertuo Coffee Maker",
    rating: 4.7,
    reviews: 1234,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "coffee-machine",
    brand: "Nespresso",
    description: "Premium capsule coffee machine with one-touch brewing.",
    features: [
      "One-touch operation",
      "Centrifusion technology",
      "Multiple cup sizes",
      "Fast heat-up time",
      "Automatic capsule ejection"
    ],
    inStock: true,
    catalogPdf: "/catalogs/nespresso-catalog.pdf"
  },

  // Electric Kettles
  {
    id: "29",
    name: "Philips HD9306 1.5L Electric Kettle",
    rating: 4.3,
    reviews: 2345,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "electric-kettle",
    brand: "Philips",
    description: "Stainless steel electric kettle for quick boiling.",
    features: [
      "1.5 Liter capacity",
      "1800W power",
      "Food-grade stainless steel",
      "Auto shut-off",
      "Boil-dry protection"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-kettle-catalog.pdf"
  },

  // Printers
  {
    id: "30",
    name: "HP LaserJet Pro Printer",
    rating: 4.6,
    reviews: 3241,
    image: "https://i.pinimg.com/736x/e9/19/5b/e9195b3cd9171578b0d5f852686d07b5.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "printer",
    brand: "HP",
    description: "High-speed laser printer for office use with automatic duplex printing.",
    features: [
      "40 pages per minute",
      "Automatic duplex printing",
      "Network ready",
      "500-sheet input tray",
      "Energy Star certified",
      "Mobile printing support"
    ],
    inStock: true,
    catalogPdf: "/catalogs/hp-printer-catalog.pdf"
  },
  {
    id: "31",
    name: "",
    rating: 4.5,
    reviews: 2134,
    image: lockerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "printer",
    brand: "Canon",
    description: "Ink tank printer with wireless connectivity.",
    features: [
      "Print, scan, copy",
      "Wireless connectivity",
      "Ink tank system",
      "High page yield",
      "Borderless printing"
    ],
    inStock: true,
    catalogPdf: "/catalogs/canon-printer-catalog.pdf"
  },

  // Projectors
  {
    id: "32",
    name: "Epson Projector 4000 Lumens",
    rating: 4.7,
    reviews: 1654,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "projector",
    brand: "Epson",
    description: "Professional business projector with high brightness for conference rooms.",
    features: [
      "4000 lumens brightness",
      "Full HD 1080p resolution",
      "HDMI connectivity",
      "Wireless presentation",
      "10,000 hours lamp life",
      "Keystone correction"
    ],
    inStock: true,
    catalogPdf: "/catalogs/epson-projector-catalog.pdf"
  },
  {
    id: "33",
    name: "BenQ MH535FHD Projector",
    rating: 4.6,
    reviews: 876,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "projector",
    brand: "BenQ",
    description: "High-brightness projector for large meeting rooms.",
    features: [
      "3600 lumens",
      "Full HD 1920x1080",
      "15000:1 contrast ratio",
      "Dual HDMI ports",
      "3D ready"
    ],
    inStock: true,
    catalogPdf: "/catalogs/benq-projector-catalog.pdf"
  },

  // Vacuum Cleaners
  {
    id: "34",
    name: "Dyson V11 Cordless Vacuum",
    rating: 4.9,
    reviews: 2341,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "vacuum-cleaner",
    brand: "Dyson",
    description: "Premium cordless vacuum with intelligent suction.",
    features: [
      "Cordless operation",
      "60 minutes runtime",
      "LCD screen display",
      "Multiple attachments",
      "HEPA filtration"
    ],
    inStock: true,
    catalogPdf: "/catalogs/dyson-vacuum-catalog.pdf"
  },
  {
    id: "35",
    name: "Eureka Forbes Vacuum Cleaner",
    rating: 4.4,
    reviews: 1567,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "vacuum-cleaner",
    brand: "Eureka Forbes",
    description: "Wet and dry vacuum cleaner for office cleaning.",
    features: [
      "1400W motor",
      "Wet & dry cleaning",
      "20 Liter capacity",
      "Blower function",
      "HEPA filter"
    ],
    inStock: true,
    catalogPdf: "/catalogs/eureka-vacuum-catalog.pdf"
  },

  // Washing Machines
  {
    id: "36",
    name: "LG 8kg Front Load Washing Machine",
    rating: 4.6,
    reviews: 1876,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "washing-machine",
    brand: "LG",
    description: "Energy-efficient front load washer with steam technology.",
    features: [
      "8kg capacity",
      "6 Motion Direct Drive",
      "Steam wash technology",
      "Smart diagnosis",
      "10-year warranty on motor"
    ],
    inStock: true,
    catalogPdf: "/catalogs/lg-washer-catalog.pdf"
  },
  {
    id: "37",
    name: "IFB 7kg Fully Automatic Top Load",
    rating: 4.4,
    reviews: 1234,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "washing-machine",
    brand: "IFB",
    description: "Top load washing machine with aqua energie feature.",
    features: [
      "7kg capacity",
      "Aqua Energie water softener",
      "3D wash system",
      "Auto balance system",
      "4-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/ifb-washer-catalog.pdf"
  },

  // TVs
  {
    id: "38",
    name: "Samsung 55'' 4K Smart TV",
    rating: 4.7,
    reviews: 2987,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "television",
    brand: "Samsung",
    description: "Premium 4K UHD Smart TV for office reception areas.",
    features: [
      "55 inch 4K UHD",
      "Crystal Processor 4K",
      "Smart TV with apps",
      "HDR support",
      "Screen mirroring"
    ],
    inStock: true,
    catalogPdf: "/catalogs/samsung-tv-catalog.pdf"
  },
  {
    id: "39",
    name: "LG 43'' Full HD LED TV",
    rating: 4.5,
    reviews: 1876,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "television",
    brand: "LG",
    description: "Full HD LED TV with smart features.",
    features: [
      "43 inch Full HD",
      "webOS smart platform",
      "Built-in Wi-Fi",
      "USB and HDMI ports",
      "1-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/lg-tv-catalog.pdf"
  },

  // Soundbars
  {
    id: "40",
    name: "Sony HT-S20R 5.1 Soundbar",
    rating: 4.6,
    reviews: 1543,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "soundbar",
    brand: "Sony",
    description: "5.1 channel soundbar with wireless rear speakers.",
    features: [
      "5.1 channel audio",
      "Wireless rear speakers",
      "Dolby Digital",
      "Bluetooth connectivity",
      "400W total power"
    ],
    inStock: true,
    catalogPdf: "/catalogs/sony-soundbar-catalog.pdf"
  },

  // Wi-Fi Routers
  {
    id: "41",
    name: "TP-Link AC1750 Dual Band Router",
    rating: 4.5,
    reviews: 2876,
    image: lockerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "wifi-router",
    brand: "TP-Link",
    description: "High-speed dual-band Wi-Fi router for office network.",
    features: [
      "AC1750 speed",
      "Dual band technology",
      "3 external antennas",
      "USB port for sharing",
      "Parental controls"
    ],
    inStock: true,
    catalogPdf: "/catalogs/tplink-router-catalog.pdf"
  },
  {
    id: "42",
    name: "Netgear Nighthawk AX6000 Router",
    rating: 4.8,
    reviews: 1234,
    image: lockerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "wifi-router",
    brand: "Netgear",
    description: "Premium Wi-Fi 6 router for high-performance networking.",
    features: [
      "Wi-Fi 6 (802.11ax)",
      "AX6000 speed",
      "8 WiFi streams",
      "Multi-Gig Ethernet",
      "Advanced security"
    ],
    inStock: true,
    catalogPdf: "/catalogs/netgear-router-catalog.pdf"
  },

  // Smart LED Bulbs
  {
    id: "43",
    name: "Philips Hue Smart LED Bulb",
    rating: 4.6,
    reviews: 3456,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "smart-led-bulbs",
    brand: "Philips",
    description: "Smart LED bulb with app control and color changing.",
    features: [
      "16 million colors",
      "App control",
      "Voice assistant compatible",
      "Dimmable",
      "Energy efficient"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-smartbulb-catalog.pdf"
  },
  {
    id: "44",
    name: "Syska Smart LED 9W Bulb",
    rating: 4.3,
    reviews: 2134,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "smart-led-bulbs",
    brand: "Syska",
    description: "Wi-Fi enabled smart LED bulb with warm white light.",
    features: [
      "9W power consumption",
      "Wi-Fi enabled",
      "App control",
      "Voice control",
      "Schedule automation"
    ],
    inStock: true,
    catalogPdf: "/catalogs/syska-smartbulb-catalog.pdf"
  },

  // Smart Plugs
  {
    id: "45",
    name: "Amazon Smart Plug",
    rating: 4.5,
    reviews: 4321,
    image: lockerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "smart-plugs",
    brand: "Amazon",
    description: "Smart plug with Alexa integration for remote control.",
    features: [
      "Works with Alexa",
      "Remote control via app",
      "Schedule routines",
      "Easy setup",
      "Compact design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/amazon-smartplug-catalog.pdf"
  },

  // Induction Cooktops
  {
    id: "46",
    name: "Prestige 2000W Induction Cooktop",
    rating: 4.4,
    reviews: 1876,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "induction-cooktop",
    brand: "Prestige",
    description: "High-power induction cooktop for office pantry.",
    features: [
      "2000W power",
      "Preset cooking menus",
      "Digital display",
      "Auto shut-off",
      "1-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/prestige-induction-catalog.pdf"
  },

  // Mixer Grinders
  {
    id: "47",
    name: "Philips HL7756 Mixer Grinder",
    rating: 4.5,
    reviews: 2543,
    image: coolerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "mixer-grinder",
    brand: "Philips",
    description: "750W mixer grinder with 3 jars for office pantry.",
    features: [
      "750W motor",
      "3 stainless steel jars",
      "Turbo mode",
      "Safety lock",
      "2-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-mixer-catalog.pdf"
  },

  // Steam Irons
  {
    id: "48",
    name: "Philips GC1905 Steam Iron",
    rating: 4.4,
    reviews: 1987,
    image: fanImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "steam-iron",
    brand: "Philips",
    description: "Steam iron with non-stick soleplate.",
    features: [
      "1440W power",
      "Continuous steam",
      "Non-stick soleplate",
      "Spray function",
      "2-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-iron-catalog.pdf"
  },

  // Dehumidifiers
  {
    id: "49",
    name: "Honeywell 50 Pint Dehumidifier",
    rating: 4.6,
    reviews: 876,
    image: acImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "dehumidifier",
    brand: "Honeywell",
    description: "High-capacity dehumidifier for large office spaces.",
    features: [
      "50 pint capacity",
      "Auto-shutoff",
      "Continuous drain option",
      "Digital controls",
      "Energy Star certified"
    ],
    inStock: true,
    catalogPdf: "/catalogs/honeywell-dehumidifier-catalog.pdf"
  },

  // Smart Home Hubs
  {
    id: "50",
    name: "Amazon Echo Dot 5th Gen",
    rating: 4.7,
    reviews: 5432,
    image: lockerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "smart-home-hubs",
    brand: "Amazon",
    description: "Smart speaker with Alexa voice assistant.",
    features: [
      "Alexa built-in",
      "Voice control",
      "Music streaming",
      "Smart home hub",
      "Compact design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/amazon-echo-catalog.pdf"
  },
  {
    id: "51",
    name: "Google Nest Mini",
    rating: 4.6,
    reviews: 4321,
    image: lockerImg,
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "smart-home-hubs",
    brand: "Google",
    description: "Smart speaker with Google Assistant.",
    features: [
      "Google Assistant",
      "Voice match technology",
      "Music streaming",
      "Smart home control",
      "Wall mountable"
    ],
    inStock: true,
    catalogPdf: "/catalogs/google-nest-catalog.pdf"
  }
];
export const products: Product[] = [
  // Cooling & Air Appliances - Air Conditioners
  {
    id: "1",
    name: "Daikin  5 Star Split Inverter AC",
    rating: 4.6,
    reviews: 2847,
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "Daikin",
    description: "Energy-efficient split AC with inverter technology for commercial spaces. Features intelligent eye technology and powerful cooling.",
    features: [
      "1.5 Ton capacity - ideal for 150-180 sq ft",
      "5 Star energy rating",
      "Inverter compressor with 10-year warranty",
      "Intelligent eye sensor",
      "PM 2.5 filter and dehumidification",
      "Stabilizer-free operation"
    ],
    inStock: true,
    catalogPdf: "/catalogs/daikin-ac-catalog.pdf"
  },
  {
    id: "2",
    name: "Blue Star 2 Ton Commercial AC",
    rating: 4.5,
    reviews: 1523,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "Blue Star",
    description: "High-performance commercial air conditioner with advanced cooling technology and energy efficiency.",
    features: [
      "2 Ton capacity for larger offices",
      "Copper condenser coil",
      "Anti-bacterial filter",
      "Low noise operation",
      "Auto restart function"
    ],
    inStock: true,
    catalogPdf: "/catalogs/bluestar-ac-catalog.pdf"
  },
  {
    id: "3",
    name: "LG 1 Ton 3 Star Window AC",
    rating: 4.3,
    reviews: 987,
    image: "https://i.pinimg.com/736x/24/4a/9f/244a9fd7bac55ff2c9a11c0d355b3163.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "LG",
    description: "Compact window AC perfect for small offices with efficient cooling.",
    features: [
      "1 Ton capacity",
      "3 Star energy rating",
      "Auto clean function",
      "Low gas detection",
      "Energy efficient"
    ],
    inStock: true,
    catalogPdf: "/catalogs/lg-ac-catalog.pdf"
  },
  {
    id: "4",
    name: "Voltas 1.5 Ton 4 Star Portable AC",
    rating: 4.4,
    reviews: 654,
    image: "https://i.pinimg.com/236x/32/41/03/3241031f4af02a6904852c78d2c55969.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-conditioner",
    brand: "Voltas",
    description: "Portable AC unit with easy mobility for flexible cooling solutions.",
    features: [
      "1.5 Ton capacity",
      "4 Star rating",
      "Easy mobility with wheels",
      "Remote control",
      "Sleep mode"
    ],
    inStock: true,
    catalogPdf: "/catalogs/voltas-ac-catalog.pdf"
  },
   // Room Heaters
  {
    id: "5",
    name: "Eureka Forbes Vacuum Cleaner",
    rating: 4.4,
    reviews: 1567,
    image: "https://i.pinimg.com/736x/56/ac/fe/56acfe676e01a79cec7a78d2ed334670.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "vacuum-cleaner",
    brand: "Eureka Forbes",
    description: "Wet and dry vacuum cleaner for office cleaning.",
    features: [
      "1400W motor",
      "Wet & dry cleaning",
      "20 Liter capacity",
      "Blower function",
      "HEPA filter"
    ],
    inStock: true,
    catalogPdf: "/catalogs/eureka-vacuum-catalog.pdf"
  },
  {
    id: "6",
    name: "Usha Quartz 800W Room Heater",
    rating: 4.1,
    reviews: 412,
    image: "https://i.pinimg.com/1200x/31/d2/6e/31d26e58828634d4ea7281fef8977367.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "room-heater",
    brand: "Usha",
    description: "Energy-efficient quartz heater ideal for small rooms and personal use.",
    features: [
      "800W quartz tubes",
      "Two heating modes",
      "Safety mesh grill",
      "Cool-touch body",
      "Portable with carry handle"
    ],
    inStock: true,
    catalogPdf: "/catalogs/usha-heater-catalog.pdf"
  },

  // Water Heaters
  {
    id: "7",
    name: "AO Smith 25L Storage Water Heater",
    rating: 4.6,
    reviews: 935,
    image: "https://i.pinimg.com/1200x/94/cf/16/94cf160a7e3d1cb03d107c8307774ebc.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "water-heater",
    brand: "AO Smith",
    description: "High-capacity storage geyser with advanced corrosion resistance for long-lasting performance.",
    features: [
      "25 Liter capacity",
      "Glass-lined tank",
      "Blue Diamond coating",
      "5-star energy rating",
      "Thermal cutout & pressure valve"
    ],
    inStock: true,
    catalogPdf: "/catalogs/aosmith-geyser-catalog.pdf"
  },
  {
    id: "8",
    name: "Crompton Arno Neo  Water Heater",
    rating: 4.4,
    reviews: 789,
    image: "https://i.pinimg.com/1200x/9a/35/99/9a3599da1472816d55f32a9cee139434.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "water-heater",
    brand: "Crompton",
    description: "Instant water heating solution with rust-proof body and powerful heating element.",
    features: [
      "15 Liter capacity",
      "3000W instant heating",
      "ABS plastic body",
      "4-level safety protection",
      "ISI certified"
    ],
    inStock: true,
    catalogPdf: "/catalogs/crompton-geyser-catalog.pdf"
  },

  // Ceiling Fans
  {
    id: "9",
    name: "Havells 1200mm Ceiling Fan",
    rating: 4.6,
    reviews: 2134,
    image: "https://images.unsplash.com/photo-1581092160607-6e7c8a0c8d8c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "ceiling-fan",
    brand: "Havells",
    description: "Energy-efficient ceiling fan with powerful air delivery. Designed for commercial spaces and large offices.",
    features: [
      "1200mm sweep size",
      "400 RPM high speed",
      "Energy-efficient motor",
      "Anti-dust coating",
      "2-year warranty",
      "Low power consumption"
    ],
    inStock: true,
    catalogPdf: "/catalogs/havells-fan-catalog.pdf"
  },
  {
    id: "10",
    name: "Orient 1400mm Industrial Ceiling Fan",
    rating: 4.7,
    reviews: 1532,
    image: "https://images.unsplash.com/photo-1581093456555-6e7c8a0c8d8c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "ceiling-fan",
    brand: "Orient",
    description: "Heavy-duty industrial ceiling fan for large commercial spaces and warehouses.",
    features: [
      "1400mm sweep for large areas",
      "High air delivery",
      "Robust construction",
      "Suitable for high ceilings",
      "3-year motor warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/orient-fan-catalog.pdf"
  },
  {
    id: "11",
    name: "Usha 900mm Table Fan",
    rating: 4.3,
    reviews: 876,
    image: "https://images.unsplash.com/photo-1586023492120-78e8e2e2c8b8?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "ceiling-fan",
    brand: "Usha",
    description: "Compact table fan for personal cooling at workstations.",
    features: [
      "900mm size",
      "3-speed settings",
      "Adjustable tilt",
      "Aerodynamic blades",
      "2-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/usha-fan-catalog.pdf"
  },
  {
    id: "12",
    name: "Atomberg 1200mm BLDC Ceiling Fan",
    rating: 4.8,
    reviews: 2341,
    image: "https://images.unsplash.com/photo-1592831250658-5e0e2a0a7e6f?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "ceiling-fan",
    brand: "Atomberg",
    description: "Super energy-efficient BLDC motor fan with remote control.",
    features: [
      "BLDC motor technology",
      "65% energy saving",
      "Remote control included",
      "Sleep mode",
      "3-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/atomberg-fan-catalog.pdf"
  },

  // Air Purifiers
  {
    id: "13",
    name: "Honeywell Air Purifier for Office",
    rating: 4.8,
    reviews: 1876,
    image: "https://images.unsplash.com/photo-1615874959474-d6090a1a7d3c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-purifier",
    brand: "Honeywell",
    description: "Professional-grade air purifier with HEPA filter technology for clean and healthy office air.",
    features: [
      "True HEPA filtration",
      "Covers up to 500 sq ft",
      "Removes 99.97% pollutants",
      "3 air cleaning levels",
      "Low noise operation",
      "Filter replacement indicator"
    ],
    inStock: true,
    catalogPdf: "/catalogs/honeywell-purifier-catalog.pdf"
  },
  {
    id: "14",
    name: "Philips AC3256 Air Purifier",
    rating: 4.7,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-purifier",
    brand: "Philips",
    description: "Advanced air purifier with VitaShield technology and smart sensors.",
    features: [
      "VitaShield IPS technology",
      "Real-time air quality display",
      "Auto mode",
      "Covers 800 sq ft",
      "Sleep mode with dimmed lights"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-purifier-catalog.pdf"
  },
  {
    id: "15",
    name: "Mi Air Purifier 3",
    rating: 4.5,
    reviews: 2876,
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "air-purifier",
    brand: "Mi",
    description: "Smart air purifier with app control and OLED display.",
    features: [
      "True HEPA filter",
      "Smart app control",
      "OLED touch display",
      "360° air intake",
      "Low power consumption"
    ],
    inStock: true,
    catalogPdf: "/catalogs/mi-purifier-catalog.pdf"
  },

  // Office Lockers
  {
    id: "16",
    name: "Godrej 12 Compartment Office Locker",
    rating: 4.7,
    reviews: 1243,
    image: "https://images.unsplash.com/photo-1581092160562-4a1e2b2c8d8c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "office-locker",
    brand: "Godrej",
    description: "Heavy-duty steel locker with 12 compartments for secure employee storage. Perfect for offices and workplaces.",
    features: [
      "12 individual compartments",
      "High-grade cold rolled steel",
      "Individual key locks",
      "Powder-coated finish",
      "Ventilated iron design",
      "5-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/godrej-locker-catalog.pdf"
  },
  {
    id: "17",
    name: "Wipro 8 Door Metal Storage Locker",
    rating: 4.5,
    reviews: 876,
    image: "https://images.unsplash.com/photo-1581093588401-fbb62a4c3e7a?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "office-locker",
    brand: "Wipro",
    description: "Durable metal locker with 8 compartments, ideal for employee personal storage.",
    features: [
      "8 spacious compartments",
      "Anti-rust coating",
      "Master key option",
      "Easy assembly",
      "Modern design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/wipro-locker-catalog.pdf"
  },

  // Heating & Comfort - Room Heaters
  {
    id: "18",
    name: "Bajaj RX11 2000W Room Heater",
    rating: 4.4,
    reviews: 1567,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "room-heater",
    brand: "Bajaj",
    description: "Powerful halogen room heater with adjustable heat settings.",
    features: [
      "2000W heating power",
      "3 heat settings",
      "Safety tip-over switch",
      "Instant heating",
      "2-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/bajaj-heater-catalog.pdf"
  },
  {
    id: "19",
    name: "Usha FH 3620 Fan Heater",
    rating: 4.3,
    reviews: 987,
    image: "https://images.unsplash.com/photo-1586023492125-27b2a57e1ef7?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "room-heater",
    brand: "Usha",
    description: "Compact fan heater with adjustable thermostat.",
    features: [
      "2000W power",
      "Fan and heat modes",
      "Adjustable thermostat",
      "Overheat protection",
      "Portable design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/usha-heater-catalog.pdf"
  },
  {
    id: "20",
    name: "Havells Oil Filled Radiator 2500W",
    rating: 4.6,
    reviews: 765,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "oil-radiator",
    brand: "Havells",
    description: "Oil-filled radiator heater for safe and efficient room heating.",
    features: [
      "2500W power",
      "11 fins for better heat distribution",
      "Adjustable thermostat",
      "Safety thermal cutout",
      "Silent operation"
    ],
    inStock: true,
    catalogPdf: "/catalogs/havells-radiator-catalog.pdf"
  },

  // Water Heaters
  {
    id: "21",
    name: "Racold 25L Storage Water Heater",
    rating: 4.5,
    reviews: 2134,
    image: "https://images.unsplash.com/photo-1581092160562-4a1e2b2c8d8c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "water-heater",
    brand: "Racold",
    description: "High-capacity electric water heater for office washrooms.",
    features: [
      "25 Liter capacity",
      "3000W heating element",
      "Titanium armor tank",
      "8-bar pressure rating",
      "5-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/racold-heater-catalog.pdf"
  },
  {
    id: "22",
    name: "AO Smith 15L Instant Water Heater",
    rating: 4.7,
    reviews: 1456,
    image: "https://i.pinimg.com/1200x/71/70/b9/7170b91e02745a241fc305fab8a356df.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "water-heater",
    brand: "AO Smith",
    description: "Instant water heater with fast heating technology.",
    features: [
      "15 Liter capacity",
      "Instant heating",
      "Blue diamond glass coating",
      "Auto thermal cutoff",
      "7-year tank warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/aosmith-heater-catalog.pdf"
  },

  // Kitchen Electronics - Microwaves
  {
    id: "23",
    name: "IFB 30L Convection Microwave Oven",
    rating: 4.6,
    reviews: 1876,
    image: "https://images.unsplash.com/photo-1586023492125-27b2a57e1ef7?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "microwave",
    brand: "IFB",
    description: "Large capacity convection microwave for office pantry.",
    features: [
      "30 Liter capacity",
      "Convection cooking",
      "101 auto cook menus",
      "Multi-stage cooking",
      "1-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/ifb-microwave-catalog.pdf"
  },
  {
    id: "24",
    name: "LG 28L Charcoal Microwave",
    rating: 4.5,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "microwave",
    brand: "LG",
    description: "Microwave with charcoal lighting heater for healthier cooking.",
    features: [
      "28 Liter capacity",
      "Charcoal lighting heater",
      "Diet fry technology",
      "Motorized rotisserie",
      "Smart inverter"
    ],
    inStock: true,
    catalogPdf: "/catalogs/lg-microwave-catalog.pdf"
  },

  // Refrigerators
  {
    id: "25",
    name: "Samsung 700L Side by Side Refrigerator",
    rating: 4.8,
    reviews: 987,
    image: "https://images.unsplash.com/photo-1571175443880-73d4828c9514?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "refrigerator",
    brand: "Samsung",
    description: "Large capacity refrigerator for office pantry storage.",
    features: [
      "700 Liter capacity",
      "Digital inverter technology",
      "Twin cooling plus",
      "Water dispenser",
      "10-year warranty on compressor"
    ],
    inStock: true,
    catalogPdf: "/catalogs/samsung-fridge-catalog.pdf"
  },
  {
    id: "26",
    name: "Whirlpool 240L Frost Free Refrigerator",
    rating: 4.4,
    reviews: 1543,
    image: "https://images.unsplash.com/photo-1581093456555-6e7c8a0c8d8c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "refrigerator",
    brand: "Whirlpool",
    description: "Mid-size frost-free refrigerator for small office use.",
    features: [
      "240 Liter capacity",
      "Frost-free technology",
      "6th Sense ActiveFresh",
      "3-star rating",
      "1-year comprehensive warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/whirlpool-fridge-catalog.pdf"
  },

  // Coffee Machines
  {
    id: "27",
    name: "Philips Espresso Coffee Machine",
    rating: 4.5,
    reviews: 923,
    image: "https://images.unsplash.com/photo-1444418185997-114540bb3b5f?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "coffee-machine",
    brand: "Philips",
    description: "Commercial espresso machine for office pantry with automatic milk frother.",
    features: [
      "15 bar pressure pump",
      "Automatic milk frother",
      "Removable water tank",
      "Cup warmer",
      "Easy cleaning",
      "Compact design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-coffee-catalog.pdf"
  },
  {
    id: "28",
    name: "Nespresso Vertuo Coffee Maker",
    rating: 4.7,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1517251318550-31d7c0bded63?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "coffee-machine",
    brand: "Nespresso",
    description: "Premium capsule coffee machine with one-touch brewing.",
    features: [
      "One-touch operation",
      "Centrifusion technology",
      "Multiple cup sizes",
      "Fast heat-up time",
      "Automatic capsule ejection"
    ],
    inStock: true,
    catalogPdf: "/catalogs/nespresso-catalog.pdf"
  },

  // Electric Kettles
  {
    id: "29",
    name: "Philips HD9306 1.5L Electric Kettle",
    rating: 4.3,
    reviews: 2345,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad2d3136?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "electric-kettle",
    brand: "Philips",
    description: "Stainless steel electric kettle for quick boiling.",
    features: [
      "1.5 Liter capacity",
      "1800W power",
      "Food-grade stainless steel",
      "Auto shut-off",
      "Boil-dry protection"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-kettle-catalog.pdf"
  },

  // Printers
  {
    id: "30",
    name: "HP LaserJet Pro Printer",
    rating: 4.6,
    reviews: 3241,
    image: "https://i.pinimg.com/736x/e9/19/5b/e9195b3cd9171578b0d5f852686d07b5.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "printer",
    brand: "HP",
    description: "High-speed laser printer for office use with automatic duplex printing.",
    features: [
      "40 pages per minute",
      "Automatic duplex printing",
      "Network ready",
      "500-sheet input tray",
      "Energy Star certified",
      "Mobile printing support"
    ],
    inStock: true,
    catalogPdf: "/catalogs/hp-printer-catalog.pdf"
  },
  {
    id: "31",
    name: "Canon Pixma G3000 All-in-One",
    rating: 4.5,
    reviews: 2134,
    image: "https://i.pinimg.com/736x/14/e9/fd/14e9fdd5763d93984ea625d0b4129fa6.jpg",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "printer",
    brand: "Canon",
    description: "Ink tank printer with wireless connectivity.",
    features: [
      "Print, scan, copy",
      "Wireless connectivity",
      "Ink tank system",
      "High page yield",
      "Borderless printing"
    ],
    inStock: true,
    catalogPdf: "/catalogs/canon-printer-catalog.pdf"
  },

  // Projectors
  {
    id: "32",
    name: "Epson Projector 4000 Lumens",
    rating: 4.7,
    reviews: 1654,
    image: "https://images.unsplash.com/photo-1593789198787-0c6b2f6a0b8c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "projector",
    brand: "Epson",
    description: "Professional business projector with high brightness for conference rooms.",
    features: [
      "4000 lumens brightness",
      "Full HD 1080p resolution",
      "HDMI connectivity",
      "Wireless presentation",
      "10,000 hours lamp life",
      "Keystone correction"
    ],
    inStock: true,
    catalogPdf: "/catalogs/epson-projector-catalog.pdf"
  },
  {
    id: "33",
    name: "BenQ MH535FHD Projector",
    rating: 4.6,
    reviews: 876,
    image: "https://images.unsplash.com/photo-1592831250658-5e0e2a0a7e6f?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "projector",
    brand: "BenQ",
    description: "High-brightness projector for large meeting rooms.",
    features: [
      "3600 lumens",
      "Full HD 1920x1080",
      "15000:1 contrast ratio",
      "Dual HDMI ports",
      "3D ready"
    ],
    inStock: true,
    catalogPdf: "/catalogs/benq-projector-catalog.pdf"
  },

  // Vacuum Cleaners
  {
    id: "34",
    name: "Dyson V11 Cordless Vacuum",
    rating: 4.9,
    reviews: 2341,
    image: "https://images.unsplash.com/photo-1558618666-f7e2f6f8e3c3?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "vacuum-cleaner",
    brand: "Dyson",
    description: "Premium cordless vacuum with intelligent suction.",
    features: [
      "Cordless operation",
      "60 minutes runtime",
      "LCD screen display",
      "Multiple attachments",
      "HEPA filtration"
    ],
    inStock: true,
    catalogPdf: "/catalogs/dyson-vacuum-catalog.pdf"
  },
  {
    id: "35",
    name: "Eureka Forbes Vacuum Cleaner",
    rating: 4.4,
    reviews: 1567,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad2d3136?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "vacuum-cleaner",
    brand: "Eureka Forbes",
    description: "Wet and dry vacuum cleaner for office cleaning.",
    features: [
      "1400W motor",
      "Wet & dry cleaning",
      "20 Liter capacity",
      "Blower function",
      "HEPA filter"
    ],
    inStock: true,
    catalogPdf: "/catalogs/eureka-vacuum-catalog.pdf"
  },

  // Washing Machines
  {
    id: "36",
    name: "LG 8kg Front Load Washing Machine",
    rating: 4.6,
    reviews: 1876,
    image: "https://images.unsplash.com/photo-1626803775159-5c6b0f3b1b1b?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "washing-machine",
    brand: "LG",
    description: "Energy-efficient front load washer with steam technology.",
    features: [
      "8kg capacity",
      "6 Motion Direct Drive",
      "Steam wash technology",
      "Smart diagnosis",
      "10-year warranty on motor"
    ],
    inStock: true,
    catalogPdf: "/catalogs/lg-washer-catalog.pdf"
  },
  {
    id: "37",
    name: "IFB 7kg Fully Automatic Top Load",
    rating: 4.4,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1626803777846-0c7e0c0e0e0e?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "washing-machine",
    brand: "IFB",
    description: "Top load washing machine with aqua energie feature.",
    features: [
      "7kg capacity",
      "Aqua Energie water softener",
      "3D wash system",
      "Auto balance system",
      "4-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/ifb-washer-catalog.pdf"
  },

  // TVs
  {
    id: "38",
    name: "Samsung 55'' 4K Smart TV",
    rating: 4.7,
    reviews: 2987,
    image: "https://images.unsplash.com/photo-1593359677879-8e1c0c3e4e3e?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "television",
    brand: "Samsung",
    description: "Premium 4K UHD Smart TV for office reception areas.",
    features: [
      "55 inch 4K UHD",
      "Crystal Processor 4K",
      "Smart TV with apps",
      "HDR support",
      "Screen mirroring"
    ],
    inStock: true,
    catalogPdf: "/catalogs/samsung-tv-catalog.pdf"
  },
  {
    id: "39",
    name: "LG 43'' Full HD LED TV",
    rating: 4.5,
    reviews: 1876,
    image: "https://images.unsplash.com/photo-1593789198787-0c6b2f6a0b8c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "television",
    brand: "LG",
    description: "Full HD LED TV with smart features.",
    features: [
      "43 inch Full HD",
      "webOS smart platform",
      "Built-in Wi-Fi",
      "USB and HDMI ports",
      "1-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/lg-tv-catalog.pdf"
  },

  // Soundbars
  {
    id: "40",
    name: "Sony HT-S20R 5.1 Soundbar",
    rating: 4.6,
    reviews: 1543,
    image: "https://images.unsplash.com/photo-1605648916362-5d2b8f9b9c3e?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "soundbar",
    brand: "Sony",
    description: "5.1 channel soundbar with wireless rear speakers.",
    features: [
      "5.1 channel audio",
      "Wireless rear speakers",
      "Dolby Digital",
      "Bluetooth connectivity",
      "400W total power"
    ],
    inStock: true,
    catalogPdf: "/catalogs/sony-soundbar-catalog.pdf"
  },

  // Wi-Fi Routers
  {
    id: "41",
    name: "TP-Link AC1750 Dual Band Router",
    rating: 4.5,
    reviews: 2876,
    image: "https://images.unsplash.com/photo-1517077304055-6e89ab6b09da?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "wifi-router",
    brand: "TP-Link",
    description: "High-speed dual-band Wi-Fi router for office network.",
    features: [
      "AC1750 speed",
      "Dual band technology",
      "3 external antennas",
      "USB port for sharing",
      "Parental controls"
    ],
    inStock: true,
    catalogPdf: "/catalogs/tplink-router-catalog.pdf"
  },
  {
    id: "42",
    name: "Netgear Nighthawk AX6000 Router",
    rating: 4.8,
    reviews: 1234,
    image: "https://images.unsplash.com/photo-1517077304055-6e89ab6b09da?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "wifi-router",
    brand: "Netgear",
    description: "Premium Wi-Fi 6 router for high-performance networking.",
    features: [
      "Wi-Fi 6 (802.11ax)",
      "AX6000 speed",
      "8 WiFi streams",
      "Multi-Gig Ethernet",
      "Advanced security"
    ],
    inStock: true,
    catalogPdf: "/catalogs/netgear-router-catalog.pdf"
  },

  // Smart LED Bulbs
  {
    id: "43",
    name: "Philips Hue Smart LED Bulb",
    rating: 4.6,
    reviews: 3456,
    image: "https://images.unsplash.com/photo-1542282088-fe58c1d7913f?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "smart-led-bulbs",
    brand: "Philips",
    description: "Smart LED bulb with app control and color changing.",
    features: [
      "16 million colors",
      "App control",
      "Voice assistant compatible",
      "Dimmable",
      "Energy efficient"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-smartbulb-catalog.pdf"
  },
  {
    id: "44",
    name: "Syska Smart LED 9W Bulb",
    rating: 4.3,
    reviews: 2134,
    image: "https://images.unsplash.com/photo-1542281281-3a7b0a8b2c3d?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "smart-led-bulbs",
    brand: "Syska",
    description: "Wi-Fi enabled smart LED bulb with warm white light.",
    features: [
      "9W power consumption",
      "Wi-Fi enabled",
      "App control",
      "Voice control",
      "Schedule automation"
    ],
    inStock: true,
    catalogPdf: "/catalogs/syska-smartbulb-catalog.pdf"
  },

  // Smart Plugs
  {
    id: "45",
    name: "Amazon Smart Plug",
    rating: 4.5,
    reviews: 4321,
    image: "https://images.unsplash.com/photo-1581092160562-4a1e2b2c8d8c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "smart-plugs",
    brand: "Amazon",
    description: "Smart plug with Alexa integration for remote control.",
    features: [
      "Works with Alexa",
      "Remote control via app",
      "Schedule routines",
      "Easy setup",
      "Compact design"
    ],
    inStock: true,
    catalogPdf: "/catalogs/amazon-smartplug-catalog.pdf"
  },

  // Induction Cooktops
  {
    id: "46",
    name: "Prestige 2000W Induction Cooktop",
    rating: 4.4,
    reviews: 1876,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "induction-cooktop",
    brand: "Prestige",
    description: "High-power induction cooktop for office pantry.",
    features: [
      "2000W power",
      "Preset cooking menus",
      "Digital display",
      "Auto shut-off",
      "1-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/prestige-induction-catalog.pdf"
  },

  // Mixer Grinders
  {
    id: "47",
    name: "Philips HL7756 Mixer Grinder",
    rating: 4.5,
    reviews: 2543,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad2d3136?w=800&h=600&fit=crop",
    videos: ["https://www.youtube.com/embed/dQw4w9WgXcQ"],
    category: "mixer-grinder",
    brand: "Philips",
    description: "750W mixer grinder with 3 jars for office pantry.",
    features: [
      "750W motor",
      "3 stainless steel jars",
      "Turbo mode",
      "Safety lock",
      "2-year warranty"
    ],
    inStock: true,
    catalogPdf: "/catalogs/philips-mixer-catalog.pdf"
  },

  // Steam Irons
  {
    id: "48",
    name: "MacBook Pro 16\" M3 Max",
      rating: 4.4,
    reviews: 1243,
    image: laptopImg,
    category: "laptops",
    brand: "Apple",
    description: "The most powerful MacBook Pro ever with M3 Max chip",
    features: [
      "16-inch Liquid Retina XDR display",
      "Apple M3 Max chip",
      "36GB unified memory",
      "1TB SSD storage",
      "Up to 22 hours battery life"
    ],
    inStock: true,
  },

  // Dehumidifiers
 
];

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};
