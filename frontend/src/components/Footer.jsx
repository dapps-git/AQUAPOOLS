import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'rgb(215, 228, 243)' }} className="pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <img src="/aq.png" alt="AquaPools" className="h-14 w-auto drop-shadow-md" />
            </Link>
            <p className="text-primary/60 text-sm leading-relaxed">
              Leading water treatment solutions in Kerala. Providing pure, safe, and healthy water for your home and industry.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-primary/8 flex items-center justify-center text-primary/50 hover:bg-primary hover:text-white transition-all duration-300">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/8 flex items-center justify-center text-primary/50 hover:bg-primary hover:text-white transition-all duration-300">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/8 flex items-center justify-center text-primary/50 hover:bg-primary hover:text-white transition-all duration-300">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-base mb-5 text-primary">Quick Links</h4>
            <ul className="space-y-3 text-primary/60 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-primary transition-colors">Our Products</Link></li>
              <li><Link to="/#services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link to="/#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/#contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4 className="font-bold text-base mb-5 text-primary">Our Branches</h4>
            <ul className="space-y-3 text-primary/60 text-sm">
              <li><Link to="/branches/palakkad" className="hover:text-primary transition-colors">Palakkad (Main)</Link></li>
              <li><Link to="/branches/cherpulassery" className="hover:text-primary transition-colors">Cherpulassery</Link></li>
              <li><Link to="/branches/ottapalam" className="hover:text-primary transition-colors">Ottapalam</Link></li>
              <li><Link to="/branches/perinthalmanna" className="hover:text-primary transition-colors">Perinthalmanna</Link></li>
              <li><Link to="/branches/pattambi" className="hover:text-primary transition-colors">Pattambi</Link></li>
              <li><Link to="/branches/valancherry" className="hover:text-primary transition-colors">Valancherry</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-base mb-5 text-primary">Contact Us</h4>
            <ul className="space-y-4 text-primary/60 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                <span>Guruvayoor Road, Koottanad, Palakkad, Kerala - 679533</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent shrink-0" />
                <a href="tel:+919747900014" className="hover:text-primary transition-colors">+91 9747900014</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent shrink-0" />
                <a href="mailto:info@aquapools.com" className="hover:text-primary transition-colors">info@aquapools.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-primary/35 text-xs">
          <p>© 2026 AQUA POOLS. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <Link to="/admin/login" className="hover:text-primary transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
