import { motion } from 'motion/react';
import { Dumbbell, Wifi, Coffee, Car, Wind, Shield, Zap, Activity } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';

const EQUIPMENT = [
  { name: "Treadmills", icon: Activity },
  { name: "Dumbbells", icon: Dumbbell },
  { name: "Cables", icon: Zap },
  { name: "Barbells", icon: Dumbbell },
  { name: "Battle Ropes", icon: Flame },
  { name: "Rowers", icon: Activity }
];

import { Flame } from 'lucide-react';

const AMENITIES = [
  { name: "Locker Room", icon: Shield },
  { name: "Sauna", icon: Wind },
  { name: "Steam Room", icon: Wind },
  { name: "Parking", icon: Car },
  { name: "Café", icon: Coffee },
  { name: "Free WiFi", icon: Wifi }
];

export function Facilities() {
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
            OUR <span className="text-power-red italic">FACILITIES</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            A world-class training environment equipped with the latest technology and premium amenities to support your fitness journey.
          </p>
        </div>
      </section>

      {/* Equipment List */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeading title="ELITE EQUIPMENT" subtitle="We invest in the best tools to help you reach your peak performance." />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {EQUIPMENT.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center hover:border-power-red transition-all group"
              >
                <div className="bg-power-red/20 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-power-red transition-colors">
                  <Icon className="w-6 h-6 text-power-red group-hover:text-white" />
                </div>
                <h4 className="font-bebas tracking-widest text-lg">{item.name}</h4>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Virtual Tour */}
      <section className="py-24 px-6 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="VIRTUAL TOUR" subtitle="Take a look around our facility from the comfort of your home." />
          <div className="aspect-video rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ" // Placeholder
              title="Gym Virtual Tour"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeading title="PREMIUM AMENITIES" subtitle="Everything you need for a comfortable and productive workout session." />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AMENITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-6 bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/[0.07] transition-all"
              >
                <div className="bg-power-red/20 w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">
                  <Icon className="w-7 h-7 text-power-red" />
                </div>
                <div>
                  <h4 className="text-2xl font-bebas tracking-widest mb-1">{item.name}</h4>
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Included for all members</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="PHOTO GALLERY" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-6">
              <img src="https://picsum.photos/seed/gym1/600/800" alt="Gym 1" className="w-full rounded-3xl" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/gym2/600/400" alt="Gym 2" className="w-full rounded-3xl" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-6">
              <img src="https://picsum.photos/seed/gym3/600/400" alt="Gym 3" className="w-full rounded-3xl" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/gym4/600/800" alt="Gym 4" className="w-full rounded-3xl" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-6">
              <img src="https://picsum.photos/seed/gym5/600/800" alt="Gym 5" className="w-full rounded-3xl" referrerPolicy="no-referrer" />
              <img src="https://picsum.photos/seed/gym6/600/400" alt="Gym 6" className="w-full rounded-3xl" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
