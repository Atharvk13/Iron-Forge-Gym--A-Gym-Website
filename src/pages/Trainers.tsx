import { motion } from 'motion/react';
import { Instagram, Award, MessageCircle, Star } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { TRAINERS, GYM_CONFIG } from '../constants';

export function Trainers() {
  const handleBookSession = (trainerName: string) => {
    const message = encodeURIComponent(`Hi, I'd like to book a personal training session with ${trainerName}.`);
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
            OUR ELITE <span className="text-power-red italic">COACHES</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Train with the best in the industry. Our certified experts are here to push your limits and help you achieve the results you've always wanted.
          </p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-8 border border-white/10 group-hover:border-power-red/50 transition-all">
                <img
                  src={trainer.photo}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60" />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                  <Button 
                    onClick={() => handleBookSession(trainer.name)}
                    className="shadow-2xl"
                  >
                    BOOK A SESSION <MessageCircle className="ml-2 w-5 h-5" />
                  </Button>
                </div>

                {/* Social Link */}
                <a
                  href={`https://instagram.com/${trainer.instagram}`}
                  target="_blank"
                  rel="noreferrer"
                  className="absolute top-6 right-6 bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-power-red transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-bebas tracking-wide group-hover:text-power-red transition-colors">
                      {trainer.name}
                    </h3>
                    <p className="text-power-red font-bebas tracking-widest text-sm">
                      {trainer.specialization}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-accent">
                    <Star className="w-4 h-4 fill-amber-accent" />
                    <span className="font-bebas text-lg">5.0</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {trainer.certifications.map((cert) => (
                    <span key={cert} className="bg-white/5 text-white/40 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/5">
                      {cert}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white/40">
                    <Award className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest">{trainer.experience} EXP</span>
                  </div>
                  <button 
                    onClick={() => handleBookSession(trainer.name)}
                    className="text-white/60 hover:text-power-red text-xs font-bold uppercase tracking-[0.2em] transition-colors"
                  >
                    ENQUIRE NOW
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-24 px-6 bg-white/5 border-y border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading 
            title="WANT TO JOIN THE TEAM?" 
            subtitle="We're always looking for passionate, certified trainers to join our elite coaching staff."
          />
          <Button variant="outline" to="/contact">
            APPLY AS A TRAINER
          </Button>
        </div>
      </section>
    </div>
  );
}
