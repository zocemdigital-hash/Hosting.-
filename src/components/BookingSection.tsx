import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Calendar, ArrowRight } from 'lucide-react';

export function BookingSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="booking" className="bg-warm-white py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="w-16 h-16 rounded-2xl bg-sage-50 flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-8 h-8 text-sage-600" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
              Ready to Take the First Step?
            </h2>
            <p className="text-stone text-lg mb-10 max-w-2xl mx-auto">
              [Insert a warm, inviting message about your free consultation. Describe what happens on the call, how long it takes, and what the client will walk away with.]
            </p>

            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg shadow-sage-100/40 border border-cream-200">
              <div className="grid md:grid-cols-3 gap-6 mb-10">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-sage-50 flex items-center justify-center mx-auto mb-3">
                    <span className="text-sage-600 font-semibold text-sm">30m</span>
                  </div>
                  <p className="text-sm font-semibold text-charcoal">Free Consultation</p>
                  <p className="text-xs text-stone mt-1">[No obligation, no pressure]</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-sage-50 flex items-center justify-center mx-auto mb-3">
                    <span className="text-sage-600 font-semibold text-sm">1:1</span>
                  </div>
                  <p className="text-sm font-semibold text-charcoal">Personalized Call</p>
                  <p className="text-xs text-stone mt-1">[Tailored to your goals]</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-sage-50 flex items-center justify-center mx-auto mb-3">
                    <span className="text-sage-600 font-semibold text-sm">Plan</span>
                  </div>
                  <p className="text-sm font-semibold text-charcoal">Custom Roadmap</p>
                  <p className="text-xs text-stone mt-1">[Leave with clear next steps]</p>
                </div>
              </div>

              <a
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base gap-2 inline-flex"
              >
                Book Your Free Call
                <ArrowRight size={18} />
              </a>
              <p className="text-xs text-stone mt-4">
                [Replace the Calendly link above with your actual scheduling link.]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
