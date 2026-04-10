import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, ArrowLeft, Calendar as CalendarIcon, Clock, User, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { TRAINERS, GYM_CONFIG } from '../constants';
import { cn } from '../lib/utils';

const SERVICES = [
  { id: 'pt', name: 'Personal Training', icon: User },
  { id: 'group', name: 'Group Class', icon: CheckCircle2 },
  { id: 'nutrition', name: 'Nutrition Consult', icon: MessageCircle },
  { id: 'physio', name: 'Physio Session', icon: Activity }
];

import { Activity } from 'lucide-react';

const TIME_SLOTS = [
  { label: 'Morning', slots: ['06:00 AM', '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM'] },
  { label: 'Afternoon', slots: ['12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'] },
  { label: 'Evening', slots: ['05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM'] }
];

export function Book() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    trainer: '',
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
    goal: '',
    notes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate EmailJS send
    setTimeout(() => {
      setIsSubmitted(true);
      const message = encodeURIComponent(
        `New Booking Request:\n` +
        `Name: ${formData.name}\n` +
        `Service: ${formData.service}\n` +
        `Trainer: ${formData.trainer}\n` +
        `Date: ${formData.date}\n` +
        `Time: ${formData.time}\n` +
        `Goal: ${formData.goal}`
      );
      window.open(`https://wa.me/${GYM_CONFIG.whatsappNumber}?text=${message}`, '_blank');
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="py-32 px-6 text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-power-red rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <Check className="w-12 h-12 text-white" strokeWidth={3} />
        </motion.div>
        <h2 className="text-5xl font-bebas tracking-tight mb-4">BOOKING SUCCESSFUL!</h2>
        <p className="text-white/60 text-lg mb-12">
          We've received your request. Our team will contact you shortly to confirm your appointment.
        </p>
        <Button to="/">BACK TO HOME</Button>
      </div>
    );
  }

  return (
    <div className="pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="BOOK AN APPOINTMENT" subtitle="Take the first step towards your fitness goals." />

        {/* Stepper */}
        <div className="flex items-center justify-between mb-16 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10 -translate-y-1/2 z-0" />
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={cn(
                "relative z-10 w-12 h-12 rounded-full flex items-center justify-center font-bebas text-xl transition-all duration-500",
                step >= s ? "bg-power-red text-white" : "bg-charcoal border-2 border-white/10 text-white/40"
              )}
            >
              {step > s ? <Check className="w-6 h-6" /> : s}
              <span className="absolute top-full mt-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap text-white/40">
                {s === 1 ? 'SELECT SERVICE' : s === 2 ? 'DATE & TIME' : 'YOUR DETAILS'}
              </span>
            </div>
          ))}
          <div 
            className="absolute top-1/2 left-0 h-0.5 bg-power-red -translate-y-1/2 z-0 transition-all duration-500" 
            style={{ width: `${(step - 1) * 50}%` }} 
          />
        </div>

        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div>
                  <h3 className="text-2xl font-bebas tracking-widest mb-6 text-power-red">1. SELECT SERVICE</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {SERVICES.map((service) => {
                      const Icon = service.icon;
                      return (
                        <label
                          key={service.id}
                          className={cn(
                            "flex items-center gap-4 p-6 rounded-2xl border-2 cursor-pointer transition-all",
                            formData.service === service.name 
                              ? "bg-power-red/10 border-power-red" 
                              : "bg-white/5 border-white/5 hover:border-white/20"
                          )}
                        >
                          <input
                            type="radio"
                            name="service"
                            className="hidden"
                            onChange={() => setFormData({ ...formData, service: service.name })}
                            required
                          />
                          <Icon className={cn("w-6 h-6", formData.service === service.name ? "text-power-red" : "text-white/40")} />
                          <span className="font-bebas tracking-widest text-lg">{service.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bebas tracking-widest mb-6 text-power-red">2. SELECT TRAINER</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {TRAINERS.map((trainer) => (
                      <label
                        key={trainer.id}
                        className={cn(
                          "relative aspect-[4/5] rounded-2xl overflow-hidden border-2 cursor-pointer transition-all",
                          formData.trainer === trainer.name 
                            ? "border-power-red" 
                            : "border-transparent opacity-60 hover:opacity-100"
                        )}
                      >
                        <input
                          type="radio"
                          name="trainer"
                          className="hidden"
                          onChange={() => setFormData({ ...formData, trainer: trainer.name })}
                          required
                        />
                        <img src={trainer.photo} alt={trainer.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <p className="font-bebas tracking-widest text-lg">{trainer.name}</p>
                          <p className="text-[10px] uppercase tracking-widest text-white/60">{trainer.specialization}</p>
                        </div>
                        {formData.trainer === trainer.name && (
                          <div className="absolute top-4 right-4 bg-power-red p-1 rounded-full">
                            <Check className="w-4 h-4" />
                          </div>
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button 
                    type="button" 
                    onClick={handleNext} 
                    disabled={!formData.service || !formData.trainer}
                  >
                    NEXT STEP <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div>
                  <h3 className="text-2xl font-bebas tracking-widest mb-6 text-power-red">3. SELECT DATE</h3>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {[...Array(14)].map((_, i) => {
                      const date = new Date();
                      date.setDate(date.getDate() + i);
                      const isSelected = formData.date === date.toDateString();
                      return (
                        <label
                          key={i}
                          className={cn(
                            "flex flex-col items-center p-3 rounded-xl border-2 cursor-pointer transition-all",
                            isSelected 
                              ? "bg-power-red/10 border-power-red" 
                              : "bg-white/5 border-white/5 hover:border-white/20"
                          )}
                        >
                          <input
                            type="radio"
                            name="date"
                            className="hidden"
                            onChange={() => setFormData({ ...formData, date: date.toDateString() })}
                          />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                          </span>
                          <span className="font-bebas text-xl">{date.getDate()}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bebas tracking-widest mb-6 text-power-red">4. SELECT TIME</h3>
                  <div className="space-y-6">
                    {TIME_SLOTS.map((group) => (
                      <div key={group.label}>
                        <p className="text-xs font-bold uppercase tracking-widest text-white/30 mb-3">{group.label}</p>
                        <div className="flex flex-wrap gap-2">
                          {group.slots.map((slot) => (
                            <label
                              key={slot}
                              className={cn(
                                "px-6 py-2 rounded-lg border-2 cursor-pointer transition-all font-bebas tracking-widest",
                                formData.time === slot 
                                  ? "bg-power-red/10 border-power-red text-white" 
                                  : "bg-white/5 border-white/5 text-white/40 hover:border-white/20"
                              )}
                            >
                              <input
                                type="radio"
                                name="time"
                                className="hidden"
                                onChange={() => setFormData({ ...formData, time: slot })}
                              />
                              {slot}
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button type="button" variant="ghost" onClick={handleBack}>
                    <ArrowLeft className="mr-2 w-5 h-5" /> BACK
                  </Button>
                  <Button 
                    type="button" 
                    onClick={handleNext} 
                    disabled={!formData.date || !formData.time}
                  >
                    NEXT STEP <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h3 className="text-2xl font-bebas tracking-widest mb-6 text-power-red">5. YOUR DETAILS</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Full Name</label>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Phone Number</label>
                    <input
                      type="tel"
                      className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                      placeholder="+1 234 567 890"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Email Address</label>
                    <input
                      type="email"
                      className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Fitness Goal</label>
                    <select
                      className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors appearance-none"
                      value={formData.goal}
                      onChange={e => setFormData({ ...formData, goal: e.target.value })}
                      required
                    >
                      <option value="" disabled className="bg-charcoal">Select Goal</option>
                      <option value="Weight Loss" className="bg-charcoal">Weight Loss</option>
                      <option value="Muscle Gain" className="bg-charcoal">Muscle Gain</option>
                      <option value="Endurance" className="bg-charcoal">Endurance</option>
                      <option value="Flexibility" className="bg-charcoal">Flexibility</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Special Notes</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 focus:outline-none focus:border-power-red transition-colors min-h-[120px]"
                    placeholder="Any injuries or specific requirements?"
                    value={formData.notes}
                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>

                <div className="flex justify-between pt-8">
                  <Button type="button" variant="ghost" onClick={handleBack}>
                    <ArrowLeft className="mr-2 w-5 h-5" /> BACK
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={!formData.name || !formData.phone || !formData.email || !formData.goal}
                  >
                    CONFIRM BOOKING <Check className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </div>
  );
}
