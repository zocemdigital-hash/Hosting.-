import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Award, GraduationCap, Heart } from 'lucide-react';

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="about" className="bg-cream-50 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-sage-200/40">
              <img
                src="https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=1200&h=1500&fit=crop"
                alt="Coach portrait"
                className="w-full h-[500px] md:h-[600px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl shadow-sage-100/50 max-w-[240px] hidden md:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-sage-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-charcoal">[Certification]</p>
                  <p className="text-[11px] text-stone">[Institution Name]</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-4 block">
              About the Coach
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-6">
              Hi, I'm [Your Name]
            </h2>
            <p className="text-stone leading-relaxed mb-6">
              [Write your professional bio here. Describe your background, what led you to specialize in PCOS and hormone health, and your personal connection to this work. Share your philosophy and what makes your approach unique.]
            </p>
            <p className="text-stone leading-relaxed mb-8">
              [Continue with your story, your certifications, and your mission. Explain why you are passionate about helping women reclaim their health and vitality.]
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-sage-600 flex-shrink-0" />
                <span className="text-sm text-stone">[Cert 1]</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-sage-600 flex-shrink-0" />
                <span className="text-sm text-stone">[Cert 2]</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-sage-600 flex-shrink-0" />
                <span className="text-sm text-stone">[Specialty]</span>
              </div>
            </div>

            <a href="#booking" className="btn-primary text-base gap-2">
              Work With Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
