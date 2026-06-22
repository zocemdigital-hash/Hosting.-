import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: '[Insert a testimonial from a client who experienced positive changes in their PCOS symptoms and overall wellbeing.]',
    name: '[Client Name]',
    location: '[Location]',
    result: '[e.g., "Balanced hormones in 3 months"]',
    image: 'https://images.pexels.com/photos/4153141/pexels-photo-4153141.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    quote: '[Insert a testimonial from a client who improved their energy, lost weight, or regained their cycle through your coaching.]',
    name: '[Client Name]',
    location: '[Location]',
    result: '[e.g., "Lost 15 lbs naturally"]',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    quote: '[Insert a testimonial from a client who felt supported and empowered throughout their hormone health journey.]',
    name: '[Client Name]',
    location: '[Location]',
    result: '[e.g., "Finally understood my body"]',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
];

export function SuccessSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="success-stories" className="bg-warm-white py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="text-center mb-14 md:mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-4 block">
            Success Stories
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
            Real Women, Real Results
          </h2>
          <p className="text-stone text-lg max-w-2xl mx-auto">
            [Insert a note about how individual results vary and how your coaching supports each client uniquely.]
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className={`card transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-sage-400 text-sage-400" />
                ))}
              </div>
              <p className="text-sm text-charcoal leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3 mb-4 pt-4 border-t border-cream-200">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                  <p className="text-xs text-stone">{t.location}</p>
                </div>
              </div>
              <div className="bg-sage-50 rounded-xl px-4 py-3">
                <p className="text-xs font-semibold text-sage-700">{t.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
