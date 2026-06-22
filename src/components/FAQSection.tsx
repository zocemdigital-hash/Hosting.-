import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: '[What is PCOS and how does it affect the body?]',
    answer: '[Insert a general, educational answer about PCOS, its symptoms, and how it impacts hormones, metabolism, and overall health. Keep it informative and non-diagnostic.]',
  },
  {
    question: '[Can PCOS symptoms be managed naturally?]',
    answer: '[Insert a description of how lifestyle, nutrition, and stress management can support hormone balance and symptom management. Avoid promising cures.]',
  },
  {
    question: '[How long does it take to see results with coaching?]',
    answer: '[Insert a realistic, individualized answer about how results vary per person, and what factors influence the timeline. Emphasize that every journey is unique.]',
  },
  {
    question: '[Do I need a diagnosis to work with you?]',
    answer: '[Insert a welcoming answer explaining that you support women at all stages — whether they have a confirmed diagnosis or are exploring symptoms.]',
  },
  {
    question: '[What does your coaching program include?]',
    answer: '[Insert a description of the typical coaching experience, including session frequency, support tools, and resources included.]',
  },
  {
    question: '[Is your approach based on diet culture or restriction?]',
    answer: '[Insert your philosophy about sustainable, nourishing habits rather than restrictive diets. Explain your stance on intuitive eating and body respect.]',
  },
  {
    question: '[Do you work with clients who have other hormone conditions?]',
    answer: '[Insert information about which conditions you support and whether you collaborate with medical professionals when appropriate.]',
  },
  {
    question: '[How do I get started?]',
    answer: '[Insert a simple, encouraging answer about booking a free consultation or downloading the free guide to learn more.]',
  },
];

export function FAQSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-cream-50 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="text-center mb-14 md:mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-4 block">
            FAQ
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
            Common Questions
          </h2>
          <p className="text-stone text-lg max-w-2xl mx-auto">
            [Insert a brief statement inviting visitors to reach out if their question is not answered here.]
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${index * 75}ms` }}
            >
              <div className="border-b border-cream-200">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                >
                  <span className="font-display text-lg font-semibold text-charcoal pr-4 group-hover:text-sage-600 transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-sage-600 flex-shrink-0 transition-transform duration-300 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-96 pb-5' : 'max-h-0'
                  }`}
                >
                  <p className="text-sm text-stone leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
