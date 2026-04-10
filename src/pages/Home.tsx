import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Dumbbell, Users, Calendar, Trophy, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GYM_CONFIG, CLASSES, TRAINERS, MEMBERSHIPS, TESTIMONIALS } from '../constants';
import { cn } from '../lib/utils';

export function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/gymhero/1920/1080?grayscale"
            alt="Gym Hero"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-block bg-power-red/10 border border-power-red/20 px-4 py-1.5 rounded-full"
          >
            <span className="text-power-red font-bebas tracking-[0.2em] text-sm uppercase">
              {GYM_CONFIG.city}'S PREMIER FITNESS HUB
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-9xl font-bebas tracking-tighter leading-[0.9] mb-8"
          >
            FORGE YOUR <span className="text-power-red italic">LEGACY</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light tracking-wide"
          >
            {GYM_CONFIG.tagline} Experience world-class training, elite equipment, and a community that pushes you to be your absolute best.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Button to="/book" size="lg" className="w-full sm:w-auto">
              BOOK FREE TRIAL
            </Button>
            <Button to="/classes" variant="outline" size="lg" className="w-full sm:w-auto">
              VIEW CLASSES
            </Button>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-md border-t border-white/10 py-8 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'MEMBERS', value: '2500+', icon: Users },
              { label: 'TRAINERS', value: '50+', icon: Dumbbell },
              { label: 'CLASSES', value: '100+', icon: Calendar },
              { label: 'YEARS', value: '15+', icon: Trophy },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-power-red font-bebas text-3xl md:text-4xl mb-1">{stat.value}</div>
                <div className="text-white/40 text-[10px] md:text-xs tracking-[0.2em] font-bold uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Classes */}
      <section className="py-24 px-6 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="FEATURED CLASSES"
            subtitle="Diverse training programs designed to challenge every fitness level and goal."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CLASSES.slice(0, 6).map((cls, idx) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-power-red/50 transition-all"
              >
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-power-red/20 p-3 rounded-xl group-hover:bg-power-red transition-colors">
                      <Dumbbell className="w-6 h-6 text-power-red group-hover:text-white" />
                    </div>
                    <span className="bg-amber-accent/20 text-amber-accent text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {cls.intensity} INTENSITY
                    </span>
                  </div>
                  <h3 className="text-2xl font-bebas tracking-wide mb-2 group-hover:text-power-red transition-colors">
                    {cls.name}
                  </h3>
                  <p className="text-white/50 text-sm mb-6 line-clamp-2">
                    {cls.description}
                  </p>
                  <div className="flex items-center justify-between text-xs font-bold tracking-widest text-white/40 uppercase">
                    <span>{cls.duration}</span>
                    <span className="w-1 h-1 bg-white/20 rounded-full" />
                    <span>{cls.category}</span>
                  </div>
                </div>
                <Link to="/classes" className="absolute inset-0 z-10" />
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button to="/classes" variant="outline">
              EXPLORE ALL CLASSES <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Trainer Spotlight */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="MEET OUR ELITE TRAINERS"
            subtitle="Expert coaches dedicated to guiding you through every step of your fitness journey."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRAINERS.map((trainer, idx) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group relative h-[500px] rounded-2xl overflow-hidden"
              >
                <img
                  src={trainer.photo}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="text-power-red font-bebas tracking-widest text-sm mb-2 block">
                    {trainer.specialization}
                  </span>
                  <h3 className="text-3xl font-bebas tracking-wide mb-4">
                    {trainer.name}
                  </h3>
                  <Button to="/trainers" variant="primary" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    VIEW PROFILE
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Preview */}
      <section className="py-24 px-6 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="CHOOSE YOUR PLAN"
            subtitle="Flexible membership options tailored to your lifestyle and fitness goals."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MEMBERSHIPS.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "relative p-8 rounded-3xl border transition-all duration-500",
                  plan.popular 
                    ? "bg-power-red border-power-red scale-105 z-10 shadow-2xl shadow-power-red/20" 
                    : "bg-white/5 border-white/10 hover:border-power-red/50"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-accent text-black text-[10px] font-bold tracking-[0.2em] px-4 py-1.5 rounded-full uppercase">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-3xl font-bebas tracking-widest mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-bebas">${plan.monthlyPrice}</span>
                  <span className={cn("text-sm font-medium", plan.popular ? "text-white/80" : "text-white/40")}>/mo</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {plan.features.slice(0, 4).map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className={cn("w-5 h-5", plan.popular ? "text-white" : "text-power-red")} />
                      <span className={plan.popular ? "text-white" : "text-white/70"}>{feature.name}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  to="/memberships" 
                  variant={plan.popular ? "secondary" : "primary"} 
                  className="w-full"
                >
                  GET STARTED
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-black overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="WHAT OUR MEMBERS SAY" />
          
          <div className="flex gap-8 overflow-x-auto pb-12 no-scrollbar snap-x">
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                className="min-w-[300px] md:min-w-[400px] bg-white/5 p-8 rounded-3xl border border-white/10 snap-center"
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
                    <span className="text-power-red text-[10px] font-bold uppercase tracking-widest">Member</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Trial CTA */}
      <section className="py-24 px-6 bg-power-red relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 opacity-10">
          <Dumbbell className="w-[600px] h-[600px] rotate-12" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-bebas tracking-tighter mb-6 text-white">
            START YOUR TRANSFORMATION TODAY
          </h2>
          <p className="text-white/90 text-lg mb-12 max-w-2xl mx-auto">
            Get a 3-day all-access pass to our facilities and classes. No commitments, just results.
          </p>
          
          <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="YOUR NAME"
              className="flex-grow bg-white/10 border border-white/20 rounded-full px-8 py-4 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all font-bebas tracking-widest"
              required
            />
            <input
              type="tel"
              placeholder="PHONE NUMBER"
              className="flex-grow bg-white/10 border border-white/20 rounded-full px-8 py-4 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all font-bebas tracking-widest"
              required
            />
            <Button variant="secondary" className="md:px-12">
              CLAIM PASS
            </Button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-charcoal">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617543867613!2d-73.985428!3d40.748441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a145!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1647891234567!5m2!1sen!2sus"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'grayscale(1) invert(1) contrast(1.2)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
