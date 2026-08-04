import React from 'react';
import { motion } from 'motion/react';
import { Compass, Ship, Award, Sparkles, ArrowUpRight } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const features = [
    {
      id: 'yacht',
      number: '01',
      title: 'Private Yacht Charters',
      description:
        'Customized vessels equipped with state-of-the-art navigation and supreme comfort for bespoke ocean journeys.',
      icon: Ship,
    },
    {
      id: 'destinations',
      number: '02',
      title: 'Handpicked Destinations',
      description:
        'Exclusive access to secluded fjords, pristine archipelagos, and off-the-beaten-path coastal sanctuaries.',
      icon: Compass,
    },
    {
      id: 'crew',
      number: '03',
      title: 'World-Class Crew',
      description:
        'Dedicated maritime professionals and personal concierges committed to flawless, personalized service.',
      icon: Award,
    },
    {
      id: 'experiences',
      number: '04',
      title: 'Tailored Luxury Experiences',
      description:
        'Curated dining, private excursions, and wellness amenities individually crafted around your desires.',
      icon: Sparkles,
    },
  ];

  return (
    <section className="w-full bg-black/40 backdrop-blur-xs text-white py-24 px-6 md:px-12 lg:px-20 border-t border-white/10 relative overflow-hidden font-['DM_Sans',sans-serif]">
      {/* Background Subtle Line Grid */}
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-3xl space-y-4">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.35em] text-white/70 uppercase block"
            >
              SECTION 1 — The Experience
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]"
            >
              Beyond a Destination. <br className="hidden sm:inline" /> Into an Experience.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-white/80 max-w-lg leading-relaxed font-normal"
          >
            Every voyage is designed to feel effortless from the moment you step aboard. Cruise through moonlit waters, discover hidden coastlines, and experience a level of comfort crafted for those who expect more than ordinary travel.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="group border border-white/20 bg-white/5 backdrop-blur-sm rounded-2xl p-7 flex flex-col justify-between hover:border-white/60 hover:bg-white/10 transition-all duration-300 min-h-70 relative cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="p-3 rounded-xl bg-white/10 border border-white/20 text-white group-hover:bg-white group-hover:text-black transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono tracking-widest text-white/50 group-hover:text-white/90 transition-colors">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-wide mb-3 leading-snug">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-white/70 leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-medium text-white/80 group-hover:text-white">
                  <span>Explore detail</span>
                  <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
