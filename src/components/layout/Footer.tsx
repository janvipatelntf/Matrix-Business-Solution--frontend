import { Link } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";

import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin} from "lucide-react";

export const Footer = () => {
  return (
    <footer className="glass-card border-t border-white/20 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="font-bold text-lg mb-4">About EliteStore</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted destination for premium electronics and gadgets. Quality products, competitive prices, and excellent service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-secondary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/category/laptops" className="text-sm text-muted-foreground hover:text-secondary transition-colors">
                  Shop Laptops
                </Link>
              </li>
              <li>
                <Link to="/category/smartphones" className="text-sm text-muted-foreground hover:text-secondary transition-colors">
                  Shop Phones
                </Link>
              </li>
              <li>
                <Link to="/inquiry" className="text-sm text-muted-foreground hover:text-secondary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-4">Branch Office</h3>
              {/* Branch Office */}
      
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>
                126 First Floor, Daulat Udyog Bhavan, Chembure-E,<br />
                Mumbai - 400071, Maharashtra
              </span>
            </li>
            <li className="flex items-start gap-2 text-sm text-muted-foreground">
              <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Mb: +91 99209 25612</span>
            </li>
          </ul>
        
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Registered Office</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
               <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>
                16 LIG Complex, Sch. No 54, Vijay Nagar,<br />
                Indore - 452010, Madhya Pradesh
              </span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                 <FaPhoneAlt className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Tel: 0731-4092005</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                 <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>info.matrixss@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 EliteStore. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
<div>
      

        
      
    </div>


    </footer>
  );
};
