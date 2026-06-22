import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight, Download } from 'lucide-react';

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-cream-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-sage-100/50 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] rounded-full bg-cream-200/60 blur-3xl" />
      </div>

      <div ref={ref} className="section-container relative z-10 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-6">
              PCOS & Hormone Health Coaching
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-semibold leading-[1.1] text-charcoal mb-6">
              Balance Your Hormones,
              <br />
              <span className="italic text-sage-600">Reclaim Your Life</span>
            </h1>
            <p className="text-lg md:text-xl text-stone leading-relaxed mb-10 max-w-lg">
              [Insert a compelling description about how you help women navigate PCOS, 
              balance hormones naturally, and achieve sustainable wellness without restrictive diets.]
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#booking" className="btn-primary text-base gap-2">
                Book a Free Consultation
                <ArrowRight size={18} />
              </a>
              <a href="#lead-magnet" className="btn-secondary text-base gap-2">
                <Download size={18} />
                Download Free PCOS Guide
              </a>
            </div>
          </div>

          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-sage-200/40">
              <img
                src="https://images.pexels.com/photos/4058225/pexels-photo-4058225.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop"
                alt="Wellness lifestyle"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sage-900/20 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl shadow-sage-100/50 max-w-[260px] hidden md:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center">
                  <span className="text-sage-600 font-semibold text-sm">[N]</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-charcoal">[Number] Women</p>
                  <p className="text-[11px] text-stone">Helped this year</p>
                </div>
              </div>
              <p className="text-xs text-stone leading-relaxed">
                [Add a brief testimonial or social proof statement here.]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
