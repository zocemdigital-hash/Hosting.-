import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight, User, Layers, Stethoscope, Leaf } from 'lucide-react';

const services = [
  {
    icon: User,
    title: '1:1 Coaching',
    description: '[Describe your personalized one-on-one coaching program, session frequency, and what clients can expect. Include duration and key focus areas.]',
    features: ['[Feature 1]', '[Feature 2]', '[Feature 3]'],
  },
  {
    icon: Layers,
    title: 'PCOS Transformation Program',
    description: '[Describe your signature PCOS program, its structure, duration, and the specific outcomes clients can work toward.]',
    features: ['[Feature 1]', '[Feature 2]', '[Feature 3]'],
  },
  {
    icon: Stethoscope,
    title: 'Hormone Balance Consultation',
    description: '[Describe your hormone consultation service, including lab review, assessment, and personalized action plan.]',
    features: ['[Feature 1]', '[Feature 2]', '[Feature 3]'],
  },
  {
    icon: Leaf,
    title: 'Nutrition & Lifestyle Support',
    description: '[Describe how you support clients with nutrition guidance, meal planning, and lifestyle modifications.]',
    features: ['[Feature 1]', '[Feature 2]', '[Feature 3]'],
  },
];

export function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="services" className="bg-warm-white py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="text-center mb-14 md:mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-4 block">
            Services
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
            Personalized Support for Your Journey
          </h2>
          <p className="text-stone text-lg max-w-2xl mx-auto">
            [Insert a brief overview of how you tailor each service to the individual needs of your clients.]
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`card group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-sage-50 flex items-center justify-center mb-6 group-hover:bg-sage-100 transition-colors">
                <service.icon className="w-6 h-6 text-sage-600" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-charcoal mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-stone leading-relaxed mb-6">
                {service.description}
              </p>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-stone">
                    <div className="w-1.5 h-1.5 rounded-full bg-sage-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 text-sm font-semibold text-sage-600 hover:text-sage-700 transition-colors group/link"
              >
                Learn More
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
