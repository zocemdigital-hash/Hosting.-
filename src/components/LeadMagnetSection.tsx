import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { createClient } from '@supabase/supabase-js';
import { BookOpen, Mail, CheckCircle, Loader2 } from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL || '',
  import.meta.env.VITE_SUPABASE_ANON_KEY || ''
);

export function LeadMagnetSection() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase
      .from('lead_magnet_signups')
      .insert([{ email: email.trim(), first_name: firstName.trim() || null, source: 'pcos_guide' }]);

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again.');
    } else {
      setStatus('success');
      setEmail('');
      setFirstName('');
    }
  };

  return (
    <section id="lead-magnet" className="bg-sage-600 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4">
              Free PCOS Starter Guide
            </h2>
            <p className="text-sage-100 text-lg mb-10 max-w-xl mx-auto">
              [Insert a compelling description of what the free guide includes — e.g., "5 steps to start balancing your hormones today, meal planning tips, and a symptom tracker."]
            </p>

            {status === 'success' ? (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <CheckCircle className="w-12 h-12 text-white mx-auto mb-4" />
                <p className="text-white font-semibold text-lg mb-2">Thank You!</p>
                <p className="text-sage-100 text-sm">
                  [Insert a message about checking their inbox for the guide and a welcome email.]
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20">
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div className="relative">
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name (optional)"
                      className="w-full px-4 py-3.5 rounded-xl bg-white/90 border-0 text-charcoal placeholder-stone focus:ring-2 focus:ring-white/50 outline-none text-sm"
                    />
                  </div>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your Email"
                      required
                      className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white/90 border-0 text-charcoal placeholder-stone focus:ring-2 focus:ring-white/50 outline-none text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-white text-sage-700 font-semibold py-3.5 rounded-xl hover:bg-cream-50 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Get My Free Guide'
                  )}
                </button>
                {status === 'error' && (
                  <p className="text-red-200 text-sm mt-3">{errorMsg}</p>
                )}
                <p className="text-sage-200 text-xs mt-4">
                  [Insert your privacy policy note — e.g., "We respect your privacy. Unsubscribe anytime."]
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
