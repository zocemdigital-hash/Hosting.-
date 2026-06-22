import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { createClient } from '@supabase/supabase-js';
import { Send, Mail, Instagram, Facebook, Linkedin, CheckCircle, Loader2 } from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL || '',
  import.meta.env.VITE_SUPABASE_ANON_KEY || ''
);

export function ContactSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase.from('contact_submissions').insert([
      {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim() || null,
        message: formData.message.trim(),
      },
    ]);

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again.');
    } else {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <section id="contact" className="bg-cream-50 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="text-center mb-14 md:mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-600 mb-4 block">
            Contact
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal mb-4">
            Let's Connect
          </h2>
          <p className="text-stone text-lg max-w-2xl mx-auto">
            [Insert an inviting message encouraging visitors to reach out with questions, collaboration ideas, or to learn more about your services.]
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-sage-100/40 border border-cream-200 h-full">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-8">
                  <CheckCircle className="w-12 h-12 text-sage-600 mb-4" />
                  <p className="text-charcoal font-semibold text-lg mb-2">Message Sent!</p>
                  <p className="text-stone text-sm">
                    [Insert a warm thank-you message and expected response time.]
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-charcoal mb-1.5 block">Name</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name"
                      className="w-full px-4 py-3.5 rounded-xl bg-cream-50 border border-cream-200 text-charcoal placeholder-stone focus:ring-2 focus:ring-sage-300 outline-none text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-charcoal mb-1.5 block">Email</label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-cream-50 border border-cream-200 text-charcoal placeholder-stone focus:ring-2 focus:ring-sage-300 outline-none text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-charcoal mb-1.5 block">Subject (optional)</label>
                    <input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can I help?"
                      className="w-full px-4 py-3.5 rounded-xl bg-cream-50 border border-cream-200 text-charcoal placeholder-stone focus:ring-2 focus:ring-sage-300 outline-none text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-charcoal mb-1.5 block">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Tell me about your journey..."
                      className="w-full px-4 py-3.5 rounded-xl bg-cream-50 border border-cream-200 text-charcoal placeholder-stone focus:ring-2 focus:ring-sage-300 outline-none text-sm transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full btn-primary gap-2 disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                  {status === 'error' && <p className="text-red-500 text-sm">{errorMsg}</p>}
                </form>
              )}
            </div>
          </div>

          <div className={`flex flex-col justify-center gap-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-sage-100/40 border border-cream-200">
              <h3 className="font-display text-xl font-semibold text-charcoal mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-sage-600" />
                  </div>
                  <div>
                    <p className="text-xs text-stone">Email</p>
                    <p className="text-sm font-semibold text-charcoal">[your-email@example.com]</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-cream-200">
                <p className="text-xs font-semibold text-charcoal mb-3">Follow Along</p>
                <div className="flex gap-3">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center hover:bg-sage-100 transition-colors">
                    <Instagram className="w-5 h-5 text-sage-600" />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center hover:bg-sage-100 transition-colors">
                    <Facebook className="w-5 h-5 text-sage-600" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-sage-50 flex items-center justify-center hover:bg-sage-100 transition-colors">
                    <Linkedin className="w-5 h-5 text-sage-600" />
                  </a>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg shadow-sage-100/40 border border-cream-200">
              <h3 className="font-display text-xl font-semibold text-charcoal mb-2">Office Hours</h3>
              <p className="text-sm text-stone mb-3">
                [Insert your typical response time and availability.]
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone">Monday – Friday</span>
                  <span className="font-semibold text-charcoal">[9:00 AM – 5:00 PM]</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone">Saturday – Sunday</span>
                  <span className="font-semibold text-charcoal">[Closed]</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
