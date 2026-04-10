import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Youtube, Facebook, Send, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { GYM_CONFIG } from '../constants';
import { cn } from '../lib/utils';

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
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
            GET IN <span className="text-power-red italic">TOUCH</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Have a question or ready to start your journey? We're here to help. Reach out to us via the form or visit our facility.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <SectionHeading title="CONTACT DETAILS" align="left" className="mb-8" />
              
              <div className="space-y-6">
                <div className="flex gap-6 items-start group">
                  <div className="bg-power-red/20 p-4 rounded-2xl group-hover:bg-power-red transition-colors">
                    <MapPin className="w-6 h-6 text-power-red group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bebas tracking-widest mb-1">OUR LOCATION</h4>
                    <p className="text-white/60 leading-relaxed">{GYM_CONFIG.address}</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="bg-power-red/20 p-4 rounded-2xl group-hover:bg-power-red transition-colors">
                    <Phone className="w-6 h-6 text-power-red group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bebas tracking-widest mb-1">PHONE NUMBER</h4>
                    <p className="text-white/60 leading-relaxed">{GYM_CONFIG.phone}</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="bg-power-red/20 p-4 rounded-2xl group-hover:bg-power-red transition-colors">
                    <Mail className="w-6 h-6 text-power-red group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bebas tracking-widest mb-1">EMAIL ADDRESS</h4>
                    <p className="text-white/60 leading-relaxed">{GYM_CONFIG.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <h4 className="text-xl font-bebas tracking-widest text-power-red">FOLLOW US</h4>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, link: GYM_CONFIG.social.instagram },
                  { icon: Youtube, link: GYM_CONFIG.social.youtube },
                  { icon: Facebook, link: GYM_CONFIG.social.facebook }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-power-red transition-all"
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[40px] p-8">
              <h4 className="text-xl font-bebas tracking-widest mb-6 text-power-red">WORKING HOURS</h4>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/60">Monday - Friday</span>
                  <span className="font-bebas tracking-widest">05:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-white/60">Saturday</span>
                  <span className="font-bebas tracking-widest">06:00 AM - 09:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Sunday</span>
                  <span className="font-bebas tracking-widest">08:00 AM - 04:00 PM</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12 h-fit"
          >
            {isSubmitted ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-4xl font-bebas tracking-widest mb-4">MESSAGE SENT!</h3>
                <p className="text-white/60 text-lg mb-10">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <Button onClick={() => setIsSubmitted(false)}>SEND ANOTHER MESSAGE</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <SectionHeading title="SEND A MESSAGE" align="left" className="mb-10" />
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Email Address</label>
                    <input
                      type="email"
                      className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Subject</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-power-red transition-colors appearance-none">
                      <option className="bg-charcoal">General Inquiry</option>
                      <option className="bg-charcoal">Membership</option>
                      <option className="bg-charcoal">Personal Training</option>
                      <option className="bg-charcoal">Complaint</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-4">Your Message</label>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 focus:outline-none focus:border-power-red transition-colors min-h-[150px]"
                    placeholder="How can we help you?"
                    required
                  />
                </div>

                <Button type="submit" className="w-full py-5 text-xl">
                  SEND MESSAGE <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[500px] w-full bg-charcoal mt-24">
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
