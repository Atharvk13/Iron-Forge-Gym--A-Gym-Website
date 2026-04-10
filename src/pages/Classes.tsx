import { useState } from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Zap, Wind, Activity, Flame, Music, MessageCircle, Info } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { CLASSES, SCHEDULE, GYM_CONFIG } from '../constants';
import { cn } from '../lib/utils';

const CATEGORIES = ['All', 'Yoga', 'Zumba', 'Strength', 'Cardio', 'HIIT', 'CrossFit'];

const ICON_MAP: Record<string, any> = {
  Wind, Zap, Dumbbell, Activity, Flame, Music
};

export function Classes() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedClass, setSelectedClass] = useState<any>(null);

  const filteredClasses = activeCategory === 'All' 
    ? CLASSES 
    : CLASSES.filter(c => c.category === activeCategory);

  const handleWhatsAppInquiry = (className: string) => {
    const message = encodeURIComponent(`Hi, I'm interested in the ${className} class at Iron Forge Gym. Can I get more details?`);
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
            CLASSES & <span className="text-power-red italic">SCHEDULE</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            From high-intensity power sessions to mindful recovery, find the perfect class to match your goals and energy.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-20 z-30 bg-charcoal/80 backdrop-blur-md border-b border-white/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full font-bebas tracking-widest text-sm transition-all",
                activeCategory === cat 
                  ? "bg-power-red text-white" 
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Class Cards */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClasses.map((cls, idx) => {
            const Icon = ICON_MAP[cls.icon] || Dumbbell;
            return (
              <motion.div
                key={cls.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-power-red/50 transition-all"
              >
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-power-red/20 p-4 rounded-2xl group-hover:bg-power-red transition-colors">
                      <Icon className="w-8 h-8 text-power-red group-hover:text-white" />
                    </div>
                    <span className="bg-amber-accent/20 text-amber-accent text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {cls.intensity} INTENSITY
                    </span>
                  </div>
                  <h3 className="text-3xl font-bebas tracking-wide mb-2 group-hover:text-power-red transition-colors">
                    {cls.name}
                  </h3>
                  <p className="text-white/50 text-sm mb-8 line-clamp-3 leading-relaxed">
                    {cls.description}
                  </p>
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex flex-col">
                      <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Duration</span>
                      <span className="text-white font-bebas tracking-widest">{cls.duration}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-white/30 text-[10px] uppercase tracking-widest font-bold">Trainer</span>
                      <span className="text-white font-bebas tracking-widest">{cls.trainer}</span>
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setSelectedClass(cls)}
                  >
                    CLASS DETAILS <Info className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Timetable */}
      <section className="py-24 px-6 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="WEEKLY TIMETABLE" subtitle="Plan your week and never miss a session." />
          
          <div className="overflow-x-auto rounded-3xl border border-white/10">
            <table className="w-full border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-power-red">
                  <th className="p-6 text-left font-bebas tracking-widest text-xl border-r border-white/10">TIME</th>
                  {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(day => (
                    <th key={day} className="p-6 text-center font-bebas tracking-widest text-xl border-r border-white/10 last:border-0">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white/5">
                {SCHEDULE.map((row, idx) => (
                  <tr key={idx} className="border-b border-white/10 last:border-0 hover:bg-white/[0.02] transition-colors">
                    <td className="p-6 font-bebas tracking-widest text-lg border-r border-white/10 bg-white/5">
                      {row.time}
                    </td>
                    {[row.mon, row.tue, row.wed, row.thu, row.fri, row.sat, row.sun].map((cell, cIdx) => (
                      <td key={cIdx} className="p-4 text-center border-r border-white/10 last:border-0">
                        {cell !== 'Rest' ? (
                          <div className="flex flex-col items-center">
                            <span className="text-sm font-bold text-white mb-1">{cell}</span>
                            <span className="text-[10px] text-white/40 uppercase tracking-widest">60 MIN</span>
                          </div>
                        ) : (
                          <span className="text-white/20 text-xs font-bold uppercase tracking-widest">REST</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Class Detail Modal */}
      <Modal 
        isOpen={!!selectedClass} 
        onClose={() => setSelectedClass(null)}
        title={selectedClass?.name}
      >
        {selectedClass && (
          <div className="space-y-8">
            <div className="flex flex-wrap gap-4">
              <span className="bg-power-red/20 text-power-red px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                {selectedClass.category}
              </span>
              <span className="bg-amber-accent/20 text-amber-accent px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                {selectedClass.intensity} INTENSITY
              </span>
              <span className="bg-white/10 text-white/60 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                {selectedClass.duration}
              </span>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-bebas tracking-widest text-power-red">ABOUT THE CLASS</h4>
              <p className="text-white/70 leading-relaxed">
                {selectedClass.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-xl font-bebas tracking-widest text-power-red">WHAT TO BRING</h4>
                <p className="text-white/70 leading-relaxed">
                  {selectedClass.whatToBring}
                </p>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-bebas tracking-widest text-power-red">TRAINER</h4>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-power-red/20 flex items-center justify-center">
                    <Dumbbell className="w-6 h-6 text-power-red" />
                  </div>
                  <div>
                    <p className="font-bebas tracking-widest text-lg">{selectedClass.trainer}</p>
                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Lead Instructor</p>
                  </div>
                </div>
              </div>
            </div>

            <Button 
              className="w-full" 
              onClick={() => handleWhatsAppInquiry(selectedClass.name)}
            >
              ENQUIRE ON WHATSAPP <MessageCircle className="ml-2 w-5 h-5" />
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
