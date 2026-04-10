import { motion } from 'motion/react';
import { Target, Heart, Shield, Award } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GYM_CONFIG } from '../constants';
import { cn } from '../lib/utils';

export function About() {
  return (
    <div className="pb-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/about-gym/1920/1080?grayscale"
            alt="About Gym"
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bebas tracking-tighter mb-4"
          >
            OUR <span className="text-power-red italic">STORY</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto uppercase tracking-[0.3em] text-sm font-bold">
            FORGING CHAMPIONS SINCE 2009
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading title="THE IRON FORGE LEGACY" align="left" className="mb-8" />
            <div className="space-y-6 text-white/70 leading-relaxed text-lg">
              <p>
                Founded in 2009 by legendary strength coach Marcus Thorne, {GYM_CONFIG.name} began as a small basement gym with a single goal: to provide a no-nonsense environment for those serious about their transformation.
              </p>
              <p>
                Over the past 15 years, we've grown into {GYM_CONFIG.city}'s premier fitness destination, but our core philosophy remains unchanged. We don't believe in shortcuts, gimmicks, or "easy" workouts. We believe in hard work, consistency, and the power of the human spirit.
              </p>
              <p>
                Today, our facility spans 20,000 square feet of elite equipment, recovery zones, and specialized training areas. We've helped thousands of members shed weight, build muscle, and most importantly, build confidence.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border-4 border-power-red/20">
              <img
                src="https://picsum.photos/seed/founder/800/800"
                alt="Marcus Thorne"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-power-red p-8 rounded-2xl shadow-2xl max-w-xs">
              <h4 className="text-2xl font-bebas tracking-widest mb-1">MARCUS THORNE</h4>
              <p className="text-white/80 text-sm font-medium uppercase tracking-widest">Founder & Head Coach</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 px-6 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="OUR CORE VALUES" subtitle="The principles that drive everything we do at Iron Forge." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "UNCOMPROMISING QUALITY", icon: Shield, desc: "We provide only the best equipment and coaching to ensure your safety and results." },
              { title: "COMMUNITY FIRST", icon: Heart, desc: "You're not just a member; you're part of a family that supports and motivates each other." },
              { title: "RESULTS DRIVEN", icon: Target, desc: "Everything we do is focused on helping you reach your specific fitness milestones." }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 p-10 rounded-3xl border border-white/10 hover:border-power-red transition-all text-center"
              >
                <div className="bg-power-red/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-8">
                  <value.icon className="w-8 h-8 text-power-red" />
                </div>
                <h3 className="text-2xl font-bebas tracking-widest mb-4">{value.title}</h3>
                <p className="text-white/60 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-xl font-bebas tracking-[0.4em] text-white/40 mb-12 uppercase">CERTIFIED EXCELLENCE</h3>
          <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all">
            {[1, 2, 3, 4, 5].map((i) => (
              <Award key={i} className="w-16 h-16" />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="FACILITY GALLERY" subtitle="Take a look inside our high-performance training environment." />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className={cn(
                  "relative rounded-2xl overflow-hidden cursor-pointer",
                  i === 1 || i === 6 ? "md:col-span-2 md:row-span-2" : ""
                )}
              >
                <img
                  src={`https://picsum.photos/seed/gym-gallery-${i}/800/800`}
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover aspect-square"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-power-red/0 hover:bg-power-red/20 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
