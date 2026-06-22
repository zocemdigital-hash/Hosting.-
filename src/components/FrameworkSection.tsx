import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Search, Scale, Heart, Sparkles } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Assess',
    description: '[Describe how you assess current health status, symptoms, lifestyle, and goals to create a personalized starting point.]',
  },
  {
    number: '02',
    icon: Scale,
    title: 'Balance',
    description: '[Describe how you work on balancing blood sugar, hormones, and stress to create a foundation for healing.]',
  },
  {
    number: '03',
    icon: Heart,
    title: 'Nourish',
    description: '[Describe how you guide nutrition, meal planning, and supplementation to support the body naturally.]',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Thrive',
    description: '[Describe how clients maintain long-term results, build confidence, and embrace a sustainable lifestyle.]',
  },
];

export function FrameworkSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="bg-cream-50 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="text-center mb-14 md:mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-4 block">
            My Approach
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
            The Transformation Framework
          </h2>
          <p className="text-stone text-lg max-w-2xl mx-auto">
            [Insert a brief statement about your proven methodology and how it guides clients from struggle to wellness.]
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="card h-full relative overflow-hidden">
                <span className="absolute top-4 right-4 font-display text-5xl font-semibold text-sage-50/80">
                  {step.number}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-sage-50 flex items-center justify-center mb-6">
                  <step.icon className="w-6 h-6 text-sage-600" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-charcoal mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-stone leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-[2px] bg-sage-200" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
