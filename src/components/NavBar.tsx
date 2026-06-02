import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export const NavBar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // 10vh scroll threshold
      setScrolled(window.scrollY > window.innerHeight * 0.1);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || isOpen ? 'bg-[#0a0a0a]/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2 z-50">
            <div className="w-5 h-5 bg-amber-500 transform rotate-45"></div>
            <span className="font-gladolia text-3xl tracking-wider text-white">Ironveil</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex gap-8">
            {['Projects', 'Services', 'About', 'Contact'].map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                className="text-white font-mileast font-medium tracking-widest text-sm hover:text-amber-500 transition-colors hover:underline underline-offset-4 decoration-amber-500 decoration-2"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <button className="bg-amber-500 text-[#0a0a0a] font-victory text-xs uppercase tracking-widest px-6 py-2.5 hover:bg-white hover:text-[#0a0a0a] transition-all duration-300">
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white hover:text-amber-500 transition-colors z-50 p-2 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`fixed inset-0 z-30 bg-[#0a0a0a]/98 backdrop-blur-lg flex flex-col justify-center items-center gap-8 transition-all duration-500 ease-in-out md:hidden ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-6">
          {['Projects', 'Services', 'About', 'Contact'].map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-white font-mileast text-2xl tracking-widest hover:text-amber-500 transition-colors"
            >
              {link}
            </a>
          ))}
          <button 
            onClick={() => setIsOpen(false)}
            className="mt-6 bg-amber-500 text-[#0a0a0a] font-victory text-sm uppercase tracking-widest px-8 py-3 hover:bg-white transition-all duration-300"
          >
            Get a Quote
          </button>
        </div>
      </div>
    </>
  );
};
