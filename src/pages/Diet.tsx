import { useState } from 'react';
import { motion } from 'motion/react';
import { Apple, Calculator, Info, CheckCircle2, MessageCircle } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { GYM_CONFIG } from '../constants';
import { cn } from '../lib/utils';

export function Diet() {
  // BMI State
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);

  // TDEE State
  const [tdeeData, setTdeeData] = useState({
    age: '',
    gender: 'male',
    weight: '',
    height: '',
    activity: '1.2'
  });
  const [tdee, setTdee] = useState<number | null>(null);

  const calculateBMI = () => {
    if (height && weight) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      setBmi(parseFloat((w / (h * h)).toFixed(1)));
    }
  };

  const calculateTDEE = () => {
    const { age, gender, weight, height, activity } = tdeeData;
    if (age && weight && height) {
      const w = parseFloat(weight);
      const h = parseFloat(height);
      const a = parseFloat(age);
      const act = parseFloat(activity);
      
      let bmr;
      if (gender === 'male') {
        bmr = 10 * w + 6.25 * h - 5 * a + 5;
      } else {
        bmr = 10 * w + 6.25 * h - 5 * a - 161;
      }
      setTdee(Math.round(bmr * act));
    }
  };

  const getBMICategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-blue-400' };
    if (val < 25) return { label: 'Normal', color: 'text-green-400' };
    if (val < 30) return { label: 'Overweight', color: 'text-yellow-400' };
    return { label: 'Obese', color: 'text-power-red' };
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
            DIET & <span className="text-power-red italic">NUTRITION</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Abs are made in the kitchen. Fuel your body with the right nutrients to maximize your performance and recovery.
          </p>
        </div>
      </section>

      {/* Calculators */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* BMI Calculator */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-[40px] p-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-power-red/20 p-3 rounded-xl">
                <Calculator className="w-6 h-6 text-power-red" />
              </div>
              <h3 className="text-3xl font-bebas tracking-widest">BMI CALCULATOR</h3>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Height (cm)</label>
                  <input
                    type="number"
                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                    placeholder="175"
                    value={height}
                    onChange={e => setHeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Weight (kg)</label>
                  <input
                    type="number"
                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                    placeholder="70"
                    value={weight}
                    onChange={e => setWeight(e.target.value)}
                  />
                </div>
              </div>
              <Button onClick={calculateBMI} className="w-full">CALCULATE BMI</Button>

              {bmi && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-6 bg-white/5 rounded-3xl border border-white/10 text-center"
                >
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Your BMI</p>
                  <p className="text-5xl font-bebas text-power-red mb-2">{bmi}</p>
                  <p className={cn("font-bold uppercase tracking-[0.2em] text-sm", getBMICategory(bmi).color)}>
                    {getBMICategory(bmi).label}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* TDEE Calculator */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-[40px] p-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-power-red/20 p-3 rounded-xl">
                <Calculator className="w-6 h-6 text-power-red" />
              </div>
              <h3 className="text-3xl font-bebas tracking-widest">TDEE CALCULATOR</h3>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Age</label>
                  <input
                    type="number"
                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                    placeholder="25"
                    value={tdeeData.age}
                    onChange={e => setTdeeData({ ...tdeeData, age: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Gender</label>
                  <select
                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors appearance-none"
                    value={tdeeData.gender}
                    onChange={e => setTdeeData({ ...tdeeData, gender: e.target.value })}
                  >
                    <option value="male" className="bg-charcoal">Male</option>
                    <option value="female" className="bg-charcoal">Female</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Activity Level</label>
                <select
                  className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors appearance-none"
                  value={tdeeData.activity}
                  onChange={e => setTdeeData({ ...tdeeData, activity: e.target.value })}
                >
                  <option value="1.2" className="bg-charcoal">Sedentary (Office job)</option>
                  <option value="1.375" className="bg-charcoal">Lightly Active (1-2 days/week)</option>
                  <option value="1.55" className="bg-charcoal">Moderately Active (3-5 days/week)</option>
                  <option value="1.725" className="bg-charcoal">Very Active (6-7 days/week)</option>
                  <option value="1.9" className="bg-charcoal">Extremely Active (Athlete)</option>
                </select>
              </div>
              <Button onClick={calculateTDEE} className="w-full">CALCULATE TDEE</Button>

              {tdee && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-6 bg-white/5 rounded-3xl border border-white/10 text-center"
                >
                  <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">Daily Maintenance Calories</p>
                  <p className="text-5xl font-bebas text-power-red mb-2">{tdee} KCAL</p>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="p-3 bg-white/5 rounded-xl">
                      <p className="text-[10px] font-bold text-white/40 uppercase">Weight Loss</p>
                      <p className="font-bebas text-lg text-blue-400">{tdee - 500} kcal</p>
                    </div>
                    <div className="p-3 bg-white/5 rounded-xl">
                      <p className="text-[10px] font-bold text-white/40 uppercase">Muscle Gain</p>
                      <p className="font-bebas text-lg text-green-400">{tdee + 500} kcal</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diet Tips */}
      <section className="py-24 px-6 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="NUTRITION TIPS" subtitle="Simple habits that make a big difference." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "HYDRATION IS KEY", desc: "Drink at least 3-4 liters of water daily to keep your metabolism high and muscles hydrated." },
              { title: "PROTEIN POWER", desc: "Aim for 1.6g to 2.2g of protein per kg of body weight to support muscle repair and growth." },
              { title: "WHOLE FOODS", desc: "Focus on unprocessed foods like lean meats, vegetables, fruits, and complex carbohydrates." },
              { title: "MEAL PREP", desc: "Plan and prepare your meals in advance to avoid impulsive, unhealthy food choices." },
              { title: "CONSISTENCY", desc: "It's not about being perfect; it's about being consistent with your healthy eating habits." },
              { title: "REST & RECOVER", desc: "Quality sleep is just as important as your diet for muscle growth and hormonal balance." }
            ].map((tip, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 p-8 rounded-3xl border border-white/10 flex gap-6"
              >
                <div className="bg-power-red/20 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-power-red" />
                </div>
                <div>
                  <h4 className="text-xl font-bebas tracking-widest mb-2">{tip.title}</h4>
                  <p className="text-white/50 text-sm leading-relaxed">{tip.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Plan CTA */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="relative rounded-[40px] overflow-hidden p-12 md:p-24 text-center">
          <div className="absolute inset-0 z-0">
            <img
              src="https://picsum.photos/seed/diet-cta/1200/600?grayscale"
              alt="Diet CTA"
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-power-red to-power-red/80" />
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-7xl font-bebas tracking-tighter mb-6">GET A CUSTOM MEAL PLAN</h2>
            <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
              Our certified nutritionists will build a personalized meal plan based on your TDEE, goals, and food preferences.
            </p>
            <Button 
              variant="secondary" 
              onClick={() => window.open(`https://wa.me/${GYM_CONFIG.whatsappNumber}?text=Hi, I'd like to get a custom meal plan!`, '_blank')}
            >
              CONSULT DIETICIAN <MessageCircle className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
