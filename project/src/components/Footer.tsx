import { Instagram, Youtube, Mail, Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { navLinks } from '@/data/content';
import BrandLogo from '@/components/BrandLogo';

export default function Footer() {
  const serviceLinks = [
    'Wedding Photography',
    'Wedding Films',
    'Pre-Wedding',
    'Cinematography',
  ];

  const socialLinks = [
    { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
    { label: 'YouTube', href: 'https://youtube.com', icon: Youtube },
  ];

  return (
    <footer className="relative bg-ink-950 border-t border-white/5 pt-20 pb-8 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <BrandLogo />
            <p className="mt-5 text-sm text-ivory-200/40 font-light leading-relaxed max-w-xs">
              Wedding photography and cinematic films crafted around your story.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-5">Services</p>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm text-ivory-200/50 hover:text-champagne-300 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-5">Navigation</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-sm text-ivory-200/50 hover:text-champagne-300 transition-colors duration-300 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] uppercase tracking-widest-3 text-champagne-400 mb-5">Contact</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:theroyweddingfilms@gmail.com"
                  className="flex items-center gap-3 text-sm text-ivory-200/50 hover:text-champagne-300 transition-colors duration-300"
                >
                  <Mail size={14} strokeWidth={1.5} />
                  theroyweddingfilms@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919000000000"
                  className="flex items-center gap-3 text-sm text-ivory-200/50 hover:text-champagne-300 transition-colors duration-300"
                >
                  <Phone size={14} strokeWidth={1.5} />
                  +91 77029 83238
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917702983238" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-ivory-200/50 hover:text-champagne-300 transition-colors duration-300"
                >
                  <MessageCircle size={14} strokeWidth={1.5} />
                  WhatsApp
                </a>
              </li>
            </ul>

            {/* Social */}
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory-200/40 hover:text-champagne-300 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Service areas */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <p className="text-xs text-ivory-200/30 font-light text-center">
            Serving weddings across India — Mumbai · Jaipur · Goa · Udaipur · Delhi · Kolkata · Bengaluru · and worldwide
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory-200/30 font-light">
            © {new Date().getFullYear()} The Roy Wedding Films. A Roy Group brand. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2 text-[10px] uppercase tracking-widest-2 text-ivory-200/40 hover:text-champagne-300 transition-colors duration-300"
          >
            Back to Top
            <ArrowUp size={12} className="group-hover:-translate-y-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </footer>
  );
}
