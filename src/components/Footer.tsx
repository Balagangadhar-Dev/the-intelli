import { Linkedin, Twitter, Facebook } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="The Intelli" className="h-8 w-auto" />
              <span className="text-xl font-bold text-gray-900 tracking-tight">The Intelli</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Empowering businesses with strategic IT solutions. We bridge the gap between complex technology and tangible results.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-intelli-blue transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-intelli-blue transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-intelli-blue transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">Services</a></li>
              <li><a href="#case-studies" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">Case Studies</a></li>
              <li><a href="#contact" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">Cloud Strategy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">AI Innovation</a></li>
              <li><a href="#" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">Data Analytics</a></li>
              <li><a href="#" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">IT Consulting</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-500 hover:text-intelli-blue text-sm transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {currentYear} The Intelli, LLC. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs">
            Designed with Intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
};
