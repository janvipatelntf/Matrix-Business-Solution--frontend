// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import logo from "../../assets/Group 192.png";

// const categoryGroups = [
//   {
//     group: "Cooling & Air Appliances",
//     items: [
//       { name: "Air Conditioner", path: "/category/air-conditioner" },
//       { name: "Air Cooler", path: "/category/air-cooler" },
//       { name: "Ceiling Fan", path: "/category/ceiling-fan" },
//       { name: "Air Purifier", path: "/category/air-purifier" },
//       { name: "Dehumidifier", path: "/category/dehumidifier" },
//     ],
//   },
//   {
//     group: "Heating & Comfort",
//     items: [
//       { name: "Room Heater", path: "/category/room-heater" },
//       { name: "Water Heater", path: "/category/water-heater" },
//       { name: "Oil Radiator", path: "/category/oil-radiator" },
//     ],
//   },
//   {
//     group: "Lighting & Smart Control",
//     items: [
//       { name: "Smart LED Bulbs", path: "/category/smart-led-bulbs" },
//       { name: "Smart Plugs", path: "/category/smart-plugs" },
//       { name: "Smart Home Hubs", path: "/category/smart-home-hubs" },
//     ],
//   },
//   {
//     group: "Kitchen Electronics",
//     items: [
//       { name: "Microwave", path: "/category/microwave" },
//       { name: "Refrigerator", path: "/category/refrigerator" },
//       { name: "Induction Cooktop", path: "/category/induction-cooktop" },
//       { name: "Electric Kettle", path: "/category/electric-kettle" },
//       { name: "Coffee Machine", path: "/category/coffee-machine" },
//       { name: "Mixer Grinder", path: "/category/mixer-grinder" },
//     ],
//   },
//   {
//     group: "Cleaning & Laundry",
//     items: [
//       { name: "Vacuum Cleaner", path: "/category/vacuum-cleaner" },
//       { name: "Washing Machine", path: "/category/washing-machine" },
//       { name: "Steam Iron", path: "/category/steam-iron" },
//     ],
//   },
//   {
//     group: "Entertainment & Utility",
//     items: [
//       { name: "Television", path: "/category/television" },
//       { name: "Soundbar", path: "/category/soundbar" },
//       { name: "Wi-Fi Router", path: "/category/wifi-router" },
//       { name: "Printer", path: "/category/printer" },
//       { name: "Projector", path: "/category/projector" },
//     ],
//   },
//   {
//     group: "Office Storage",
//     items: [{ name: "Office Locker", path: "/category/office-locker" }],
//   },
// ];

// export const Header = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const location = useLocation();

//   return (
//     <header className="sticky top-0 z-50 glass-nav">
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between h-16">
//           <Link to="/" className="flex items-center space-x-3 group">
//             <img
//               src={logo}
//               alt="Matrix Logo"
//               className="h-10 w-auto opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-105"
//             />
//             <div className="flex flex-col items-center  leading-tight">
//               <span className="text-[21px] font-extrabold text-gray-900 group-hover:text-primary transition-colors duration-300 ">
//                 Matrix
//               </span>
//               <span className="text-[16px] font-bold text-gray-900 group-hover:text-primary transition-colors duration-400">
//                 Business Solution
//               </span>
//             </div>
//           </Link>

//           {/* Desktop Search */}
//           <div className="hidden md:flex flex-1 max-w-xl mx-8">
//             <div className="relative w-full">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
//               <Input
//                 type="search"
//                 placeholder="Search for products, brands and more..."
//                 className="w-full pl-10 glass-card border-white/30"
//               />
//             </div>
//           </div>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center space-x-6">
//             {/* <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button variant="ghost" className="font-medium">
//                   Categorie=
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent className="glass-card w-[700px] max-h-[500px] overflow-y-auto p-4 bg-background z-50">
//                 <div className="grid grid-cols-3 gap-6">
//                   {categoryGroups.map((group) => (
//                     <div key={group.group} className="space-y-2">
//                       <h3 className="font-semibold text-sm text-primary mb-3">{group.group}</h3>
//                       {group.items.map((item) => (
//                         <DropdownMenuItem key={item.path} asChild>
//                           <Link to={item.path} className="w-full cursor-pointer text-sm hover:text-secondary">
//                             {item.name}
//                           </Link>
//                         </DropdownMenuItem>
//                       ))}
//                     </div>
//                   ))}
//                 </div>
//               </DropdownMenuContent>
//             </DropdownMenu> */}

//             <Link to="/inquiry">
//               <Button variant="ghost">Contact</Button>
//             </Link>

//             <Link to="/inquiry">
//               <Button variant="ghost">About us</Button>
//             </Link>
//             <Link to="/inquiry">
//               <Button variant="ghost">Privacy policy</Button>
//             </Link>
//           </nav>

//           {/* Mobile Menu Button */}
//           <Button
//             variant="ghost"
//             size="icon"
//             className="md:hidden"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           >
//             {mobileMenuOpen ? <X /> : <Menu />}
//           </Button>
//         </div>

//         {/* Mobile Search */}
//         <div className="md:hidden pb-4">
//           <div className="relative">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
//             <Input
//               type="search"
//               placeholder="Search products..."
//               className="w-full pl-10 glass-card"
//             />
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {/* {mobileMenuOpen && (
//         <div className="md:hidden glass-card border-t border-white/20 animate-fade-in">
//           <div className="container mx-auto px-4 py-4 space-y-4">
//             {categoryGroups.map((group) => (
//               <div key={group.group} className="space-y-2">
//                 <h3 className="font-semibold text-xs text-primary">
//                   {group.group}
//                 </h3>
//                 {group.items.map((item) => (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     className="block py-1 pl-3 text-sm hover:text-secondary transition-colors"
//                     onClick={() => setMobileMenuOpen(false)}
//                   >
//                     {item.name}
//                   </Link>
//                 ))}
//               </div>
//             ))}
//             <div className="border-t border-white/20 pt-4 space-y-2">
//               <Link
//                 to="/inquiry"
//                 className="block py-2 hover:text-secondary transition-colors"
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 Contact
//               </Link>
//               <Link
//                 to="/login"
//                 className="block py-2 hover:text-secondary transition-colors"
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 Login
//               </Link>
//             </div>
//           </div>
//         </div>
//       )} */}
//     </header>
//   );
// };
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "../../assets/Group 192.png";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img
              src={logo}
              alt="Matrix Logo"
              className="h-10 w-auto opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-[21px] font-extrabold text-gray-900 group-hover:text-primary transition-colors duration-300">
                Matrix
              </span>
              <span className="text-[14px] font-semibold text-gray-700 group-hover:text-primary transition-colors duration-300">
                Business Solution
              </span>
            </div>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="search"
                placeholder="Search for products, brands and more..."
                className="w-full pl-10 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link to="/inquiry">
              <Button variant="ghost">Contact</Button>
            </Link>
            <Link to="/about">
              <Button variant="ghost">About Us</Button>
            </Link>
            <Link to="/privacy-policy">
              <Button variant="ghost">Privacy Policy</Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="search"
              placeholder="Search products..."
              className="w-full pl-10 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md animate-fade-in">
          <div className="container mx-auto px-4 py-4 space-y-3">
            <Link
              to="/contact"
              className="block text-gray-700 text-sm font-medium hover:text-primary transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              to="/about"
              className="block text-gray-700 text-sm font-medium hover:text-primary transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              to="/privacy-policy"
              className="block text-gray-700 text-sm font-medium hover:text-primary transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
