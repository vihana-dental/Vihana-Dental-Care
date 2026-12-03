import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, HeartPulse, ScanLine, CheckCircle2 } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const springTransition = { type: 'spring', stiffness: 100, damping: 20 };

  return (
    <section className="py-20 bg-white text-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-16">
        {/* Header Title */}
        <motion.div 
          className="text-center max-w-3xl mx-auto space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={springTransition}
        >
          <div className="inline-flex items-center gap-1.5 bg-brand-700/10 text-brand-950 text-xs font-bold px-4 py-1.5 rounded-full border border-brand-700/20">
            <span>About Vihana Dental Care</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-sans">
            A family dental clinic in Kalapatti.
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            We combine computer-guided implant dentistry and digital diagnostics with gentle care for every patient, from a first checkup to a full treatment plan.
          </p>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={springTransition}
          className="bg-[#F5F5F7] text-slate-800 rounded-[32px] p-8 sm:p-12 space-y-8 border border-slate-200/60"
        >
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-brand-700/10 text-brand-950 text-xs font-bold px-4 py-1.5 rounded-full border border-brand-700/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Why Kalapatti Chooses Vihana</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Modern dentistry, gently done.
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Vihana Dental Care is a dental clinic in Kalapatti, Coimbatore, offering root canal treatment, crowns and bridges, cosmetic dentistry, pediatric care and same-day emergency appointments. We quote prices upfront, keep waiting times short and follow up after every procedure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              'Root canal treatment (RCT), crowns & bridges',
              'Cosmetic dentistry & smile makeovers',
              'Pediatric dental care for kids of all ages',
              'Emergency treatment with same-day appointments',
              'Transparent, upfront pricing',
              'Short wait times & follow-up care',
              'Walk-ins welcome, or book online in advance',
              'Gentle care for nervous patients'
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-sm text-slate-700 bg-white border border-slate-200/80 rounded-2xl px-4 py-3">
                <CheckCircle2 className="w-4 h-4 text-brand-800 mt-0.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 4 Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={springTransition}
            whileHover={{ y: -6 }}
            className="bg-[#F5F5F7] p-8 rounded-[28px] border border-slate-200/60 shadow-xs hover:shadow-xl transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-700/10 text-brand-950 flex items-center justify-center mb-5 border border-brand-700/20">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-2">5+ Years Experience</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Over 5,000 successful computer-guided implants, Invisalign cases, and laser root canals delivered in Coimbatore.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springTransition, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="bg-[#F5F5F7] p-8 rounded-[28px] border border-slate-200/60 shadow-xs hover:shadow-xl transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-800 flex items-center justify-center mb-5 border border-emerald-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-2">German Class-B Suite</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Class-B autoclave sterilisation for instruments, following standard infection-control protocols.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springTransition, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="bg-[#F5F5F7] p-8 rounded-[28px] border border-slate-200/60 shadow-xs hover:shadow-xl transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-700/10 text-brand-950 flex items-center justify-center mb-5 border border-brand-700/20">
              <ScanLine className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-2">3D Scanner & Laser</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Low-radiation 3D CBCT scans, iTero intraoral scanning for aligners, and soft-tissue dental lasers.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ...springTransition, delay: 0.3 }}
            whileHover={{ y: -6 }}
            className="bg-[#F5F5F7] p-8 rounded-[28px] border border-slate-200/60 shadow-xs hover:shadow-xl transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-800 flex items-center justify-center mb-5 border border-indigo-500/20">
              <HeartPulse className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 mb-2">Gentle, Comfortable Care</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Computer-controlled local anaesthesia, used to keep treatment as comfortable as possible.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
