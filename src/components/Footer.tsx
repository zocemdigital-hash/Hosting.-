import { Instagram, Facebook, Linkedin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-charcoal text-warm-100">
      <div className="section-container py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-10 md:gap-12 mb-12">
          <div>
            <p className="font-display text-xl font-semibold text-white mb-4">[Your Name]</p>
            <p className="text-sm text-stone leading-relaxed mb-4">
              [Insert a brief tagline or mission statement about your coaching practice.]
            </p>
            <div className="flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                <Linkedin className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-white mb-4">Quick Links</p>
            <ul className="space-y-2">
              <li><a href="#about" className="text-sm text-stone hover:text-white transition-colors">About</a></li>
              <li><a href="#services" className="text-sm text-stone hover:text-white transition-colors">Services</a></li>
              <li><a href="#success-stories" className="text-sm text-stone hover:text-white transition-colors">Success Stories</a></li>
              <li><a href="#faq" className="text-sm text-stone hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-sm text-stone hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-white mb-4">Legal</p>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-stone hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-stone hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-stone hover:text-white transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone">
            © {new Date().getFullYear()} [Your Business Name]. All rights reserved.
          </p>
          <p className="text-xs text-stone flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-sage-400" /> for women's wellness
          </p>
        </div>
      </div>
    </footer>
  );
}
