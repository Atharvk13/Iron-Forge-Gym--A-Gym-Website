import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Send, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { TESTIMONIALS } from '../constants';
import { cn } from '../lib/utils';

export function Feedback() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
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
            MEMBER <span className="text-power-red italic">FEEDBACK</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Your journey inspires us. Share your experience and help us build a stronger community together.
          </p>
        </div>
      </section>

      {/* Review Form */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12">
          <SectionHeading title="SHARE YOUR EXPERIENCE" align="left" className="mb-10" />
          
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bebas tracking-widest mb-2">THANK YOU!</h3>
              <p className="text-white/60">Your review has been submitted for moderation.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Your Rating</label>
                <div className="flex gap-2 ml-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={cn(
                          "w-8 h-8 transition-colors",
                          (hoverRating || rating) >= star 
                            ? "text-amber-accent fill-amber-accent" 
                            : "text-white/10"
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Membership Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors appearance-none">
                    <option className="bg-charcoal">Basic</option>
                    <option className="bg-charcoal">Pro</option>
                    <option className="bg-charcoal">Elite</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Your Review</label>
                <textarea
                  className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 focus:outline-none focus:border-power-red transition-colors min-h-[150px]"
                  placeholder="Tell us about your journey..."
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                SUBMIT REVIEW <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* Transformations */}
      <section className="py-24 px-6 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="TRANSFORMATIONS" subtitle="Real results from real members. Your hard work pays off." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { name: "David S.", duration: "6 Months", before: "https://picsum.photos/seed/before1/600/600", after: "https://picsum.photos/seed/after1/600/600" },
              { name: "Sarah L.", duration: "1 Year", before: "https://picsum.photos/seed/before2/600/600", after: "https://picsum.photos/seed/after2/600/600" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-[40px] overflow-hidden p-8"
              >
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="relative">
                    <img src={item.before} alt="Before" className="w-full aspect-square object-cover rounded-2xl" referrerPolicy="no-referrer" />
                    <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">Before</span>
                  </div>
                  <div className="relative">
                    <img src={item.after} alt="After" className="w-full aspect-square object-cover rounded-2xl border-2 border-power-red" referrerPolicy="no-referrer" />
                    <span className="absolute top-4 left-4 bg-power-red text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">After</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <h4 className="text-2xl font-bebas tracking-widest">{item.name}</h4>
                  <span className="text-power-red font-bebas tracking-widest text-lg">{item.duration} JOURNEY</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Static Reviews */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeading title="MEMBER STORIES" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 p-8 rounded-3xl border border-white/10"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4", i < t.rating ? "text-amber-accent fill-amber-accent" : "text-white/20")} />
                ))}
              </div>
              <p className="text-white/70 italic mb-8 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <img src={t.photo} alt={t.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bebas tracking-widest text-lg">{t.name}</h4>
                  <span className="text-power-red text-[10px] font-bold uppercase tracking-widest">Verified Member</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
