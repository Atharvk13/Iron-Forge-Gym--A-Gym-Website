import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, HelpCircle, MessageCircle } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { MEMBERSHIPS, GYM_CONFIG } from '../constants';
import { cn } from '../lib/utils';

const FAQS = [
  { q: "Can I cancel my membership anytime?", a: "Monthly plans can be cancelled with 30 days notice. Annual plans are committed for the full term but offer a significant discount." },
  { q: "Do you offer student or corporate discounts?", a: "Yes! We offer 15% off for students with valid ID and custom packages for corporate teams of 5 or more." },
  { q: "Are group classes included in all plans?", a: "Group classes are included in the Pro and Elite plans. Basic members can join individual classes for a small drop-in fee." },
  { q: "Can I freeze my membership if I'm away?", a: "Yes, you can freeze your membership for up to 3 months per year for a small administrative fee." },
  { q: "Is there a joining fee?", a: "We have a one-time $49 initiation fee which covers your fitness assessment and access keycard." }
];

export function Memberships() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleGetStarted = (planName: string) => {
    const message = encodeURIComponent(`Hi, I'm interested in the ${planName} ${billingCycle} plan at Iron Forge Gym. How do I get started?`);
    window.open(`https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bebas tracking-tighter mb-6"
          >
            MEMBERSHIP <span className="text-power-red italic">PLANS</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Invest in your greatest asset: yourself. Choose the plan that fits your goals and join the Iron Forge community.
          </p>
        </div>
      </section>

      {/* Toggle */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
          <div className="bg-white/5 p-1.5 rounded-full border border-white/10 flex items-center gap-2">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={cn(
                "px-8 py-2 rounded-full font-bebas tracking-widest text-sm transition-all",
                billingCycle === 'monthly' ? "bg-white text-black" : "text-white/60 hover:text-white"
              )}
            >
              MONTHLY
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={cn(
                "px-8 py-2 rounded-full font-bebas tracking-widest text-sm transition-all relative",
                billingCycle === 'annual' ? "bg-white text-black" : "text-white/60 hover:text-white"
              )}
            >
              ANNUAL
              <span className="absolute -top-3 -right-4 bg-power-red text-white text-[8px] font-bold px-2 py-0.5 rounded-full">
                SAVE 20%
              </span>
            </button>
          </div>
          <p className="text-white/40 text-xs font-bold uppercase tracking-widest">
            {billingCycle === 'annual' ? "Billed annually for maximum savings" : "Flexible month-to-month billing"}
          </p>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          {MEMBERSHIPS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "relative p-10 rounded-[40px] border transition-all duration-500",
                plan.popular 
                  ? "bg-power-red border-power-red md:scale-110 z-10 shadow-2xl shadow-power-red/30 py-16" 
                  : "bg-white/5 border-white/10 hover:border-power-red/50"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-amber-accent text-black text-[10px] font-bold tracking-[0.2em] px-6 py-2 rounded-full uppercase shadow-xl">
                  MOST POPULAR CHOICE
                </div>
              )}
              
              <h3 className="text-4xl font-bebas tracking-widest mb-4">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-6xl font-bebas">
                  ${billingCycle === 'monthly' ? plan.monthlyPrice : Math.floor(plan.annualPrice / 12)}
                </span>
                <span className={cn("text-sm font-bold uppercase tracking-widest", plan.popular ? "text-white/80" : "text-white/40")}>
                  / month
                </span>
              </div>

              <div className="space-y-6 mb-12">
                <p className={cn("text-xs font-bold uppercase tracking-[0.2em]", plan.popular ? "text-white/80" : "text-white/40")}>
                  WHAT'S INCLUDED:
                </p>
                <ul className="space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className={cn("w-5 h-5 mt-0.5 shrink-0", plan.popular ? "text-white" : "text-power-red")} />
                      ) : (
                        <X className="w-5 h-5 mt-0.5 shrink-0 text-white/20" />
                      )}
                      <span className={cn(
                        "text-sm leading-tight",
                        feature.included ? (plan.popular ? "text-white" : "text-white/90") : "text-white/30"
                      )}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                variant={plan.popular ? "secondary" : "primary"} 
                className="w-full py-5 text-xl"
                onClick={() => handleGetStarted(plan.name)}
              >
                GET STARTED NOW
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 max-w-3xl mx-auto">
        <SectionHeading title="FREQUENTLY ASKED QUESTIONS" />
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div 
              key={idx} 
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-bebas tracking-widest text-lg md:text-xl">{faq.q}</span>
                <HelpCircle className={cn("w-5 h-5 transition-transform", openFaq === idx ? "rotate-180 text-power-red" : "text-white/40")} />
              </button>
              <AnimatePresence>
                {openFaq === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-white/60 leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Plan CTA */}
      <section className="py-24 px-6 bg-power-red text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bebas tracking-tighter mb-6">NEED A CUSTOM PLAN?</h2>
          <p className="text-white/90 text-lg mb-10">
            We offer specialized packages for athletes, corporate groups, and families. Let's build a plan that works for you.
          </p>
          <Button variant="secondary" to="/contact">
            CONTACT OUR TEAM <MessageCircle className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
