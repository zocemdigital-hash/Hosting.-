import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Award, Users, Clock, Heart } from 'lucide-react';

const stats = [
  {
    icon: Award,
    number: '[X+]',
    label: 'Years of Experience',
    description: '[Insert your years of experience in hormone health and PCOS coaching.]',
  },
  {
    icon: Users,
    number: '[X+]',
    label: 'Women Supported',
    description: '[Insert the number of clients you have helped on their wellness journey.]',
  },
  {
    icon: Heart,
    number: '[X]',
    label: 'Certifications',
    description: '[List your relevant certifications, e.g., Holistic Nutrition, Functional Health, etc.]',
  },
  {
    icon: Clock,
    number: '[X+]',
    label: 'Hours of Coaching',
    description: '[Insert total hours of coaching delivered or personalized sessions completed.]',
  },
];

export function TrustSection() {
  const { ref, isVisible } = useScrollAnimation(0.15);

  return (
    <section className="bg-warm-white py-16 md:py-24">
      <div ref={ref} className="section-container">
        <div className="text-center mb-14 md:mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-4 block">
            Why Trust Me
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
            Backed by Experience, Built on Results
          </h2>
          <p className="text-stone text-lg max-w-2xl mx-auto">
            [Add a brief statement about your credentials and commitment to your clients.]
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`card text-center group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-sage-50 flex items-center justify-center mx-auto mb-5 group-hover:bg-sage-100 transition-colors">
                <stat.icon className="w-6 h-6 text-sage-600" />
              </div>
              <p className="font-display text-3xl md:text-4xl font-semibold text-charcoal mb-2">
                {stat.number}
              </p>
              <p className="text-sm font-semibold text-charcoal mb-2">{stat.label}</p>
              <p className="text-xs text-stone leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
