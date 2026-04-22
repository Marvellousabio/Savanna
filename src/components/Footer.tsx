import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-savanna-border bg-white pt-16 pb-24 md:pb-16 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-bold text-xl">
                S
              </div>
              <span className="text-2xl font-bold tracking-tight text-savanna-dark">
                Savanna
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-savanna-secondary">
              Africa's premier marketplace for secure, escrow-backed commerce. We empower local businesses and protect every transaction.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-savanna-surface text-savanna-secondary hover:bg-primary hover:text-white transition-all">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-savanna-surface text-savanna-secondary hover:bg-primary hover:text-white transition-all">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-savanna-surface text-savanna-secondary hover:bg-primary hover:text-white transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-savanna-dark">Marketplace</h3>
            <ul className="mt-6 space-y-4">
              <li><Link to="/marketplace" className="text-sm text-savanna-secondary hover:text-primary transition-colors">Browse Products</Link></li>
              <li><Link to="/marketplace?category=fashion" className="text-sm text-savanna-secondary hover:text-primary transition-colors">Fashion & Style</Link></li>
              <li><Link to="/marketplace?category=tech" className="text-sm text-savanna-secondary hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="/marketplace?category=services" className="text-sm text-savanna-secondary hover:text-primary transition-colors">Professional Services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-savanna-dark">Legal & Support</h3>
            <ul className="mt-6 space-y-4">
              <li><Link to="/pricing" className="text-sm text-savanna-secondary hover:text-primary transition-colors">Pricing Plans</Link></li>
              <li><Link to="/about" className="text-sm text-savanna-secondary hover:text-primary transition-colors">How Escrow Works</Link></li>
              <li><Link to="/contact" className="text-sm text-savanna-secondary hover:text-primary transition-colors">Contact Support</Link></li>
              <li><Link to="/dispute/sample" className="text-sm text-savanna-secondary hover:text-primary transition-colors">Dispute Resolution</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-savanna-dark">Get in Touch</h3>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start space-x-3 text-sm text-savanna-secondary">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>support@savanna.africa</span>
              </li>
              <li className="flex items-start space-x-3 text-sm text-savanna-secondary">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>+234 (0) 800 SAVANNA</span>
              </li>
              <li className="flex items-start space-x-3 text-sm text-savanna-secondary">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <span>Victoria Island, Lagos, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 border-t border-savanna-border pt-8 text-center sm:flex sm:items-center sm:justify-between">
          <p className="text-xs text-savanna-secondary">
            &copy; {new Date().getFullYear()} Savanna Technologies Ltd. All rights reserved. Registered in Nigeria & Ghana.
          </p>
          <div className="mt-4 flex justify-center space-x-6 sm:mt-0">
            <Link to="#" className="text-xs text-savanna-secondary hover:text-primary transition-colors text-nowrap">Privacy Policy</Link>
            <Link to="#" className="text-xs text-savanna-secondary hover:text-primary transition-colors text-nowrap">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
