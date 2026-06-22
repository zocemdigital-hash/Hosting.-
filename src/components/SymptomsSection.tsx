import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { TrendingUp, Battery, CalendarDays, Droplets, Cookie, Apple, CloudSun, Smile } from 'lucide-react';

const symptoms = [
  {
    icon: TrendingUp,
    title: 'Weight Gain',
    description: '[Describe how PCOS-related weight gain can feel resistant and how you address it.]',},
  {
    icon: Battery,
    title: 'Fatigue',
    description: '[Describe how you help clients overcome chronic exhaustion and restore energy.]',},
  {
    icon: CalendarDays,
    title: 'Irregular Cycles',
    description: '[Explain your approach to supporting menstrual cycle regulation naturally.]',},
  {
    icon: Droplets,
    title: 'Hormonal Acne',
    description: '[Describe how you help clients address skin concerns from the inside out.]',},
  {
    icon: Cookie,
    title: 'Cravings',
    description: '[Explain how you help clients balance blood sugar to reduce intense cravings.]',},
  {
    icon: Apple,
    title: 'Bloating',
    description: '[Describe how you support gut health and digestive comfort.]',},
  {
    icon: CloudSun,
    title: 'Mood Swings',
    description: '[Explain how hormone balance can support emotional stability and wellbeing.]',},
  {
    icon: Smile,
    title: 'Low Energy',
    description: '[Describe how you help clients restore vitality and feel like themselves again.]',},
];

export function SymptomsSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="bg-cream-50 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="text-center mb-14 md:mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-4 block">
            Common Symptoms
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
            You Are Not Alone
          </h2>
          <p className="text-stone text-lg max-w-2xl mx-auto">
            [Insert a compassionate statement about how these symptoms are common and manageable with the right support.]
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {symptoms.map((symptom, index) => (
            <div
              key={index}
              className={`card group transition-all duration-700 hover:border-sage-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 75}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-sage-50 flex items-center justify-center mb-4 group-hover:bg-sage-100 transition-colors">
                <symptom.icon className="w-5 h-5 text-sage-600" />
              </div>
              <h3 className="font-display text-xl font-semibold text-charcoal mb-2">
                {symptom.title}
              </h3>
              <p className="text-sm text-stone leading-relaxed">{symptom.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
