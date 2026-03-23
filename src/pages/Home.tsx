import React from 'react';
import { motion } from 'motion/react';
import { Countdown } from '../components/Countdown';
import { Twitch, Youtube, Music, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EVENTS } from '../constants';

export const Home: React.FC = () => {
  const mainFight = EVENTS.find(e => e.type === 'fight');

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2040&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-9xl font-display font-bold leading-none mb-6">
              THE NEXT <br />
              <span className="text-primary">CHAPTER.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-light tracking-wide">
              Streaming. Music. Combat. Experience the official hub of Machala.
            </p>
            
            {mainFight && (
              <div className="bg-white/5 border border-white/10 p-6 md:p-10 rounded-2xl backdrop-blur-sm">
                <h2 className="text-sm uppercase tracking-[0.3em] text-primary mb-4">Countdown to Fight Night</h2>
                <Countdown targetDate={mainFight.date} />
                <p className="text-white/50 text-sm mt-4">{mainFight.title} — {mainFight.location}</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Streaming Hub */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl mb-6">LIVE ON <span className="text-[#9146FF]">TWITCH</span></h2>
              <p className="text-white/60 mb-8 text-lg leading-relaxed">
                Join the community every week for gaming, music production, and exclusive Q&As. 
                Don't miss the next session.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://twitch.tv" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#9146FF] hover:bg-[#772ce8] text-white px-8 py-4 rounded-full font-bold transition-all"
                >
                  <Twitch size={20} />
                  FOLLOW ON TWITCH
                </a>
                <Link 
                  to="/events"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-primary text-white px-8 py-4 rounded-full font-bold transition-all"
                >
                  VIEW SCHEDULE
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div className="aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Placeholder for Twitch Embed */}
              <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                <Twitch size={64} className="text-[#9146FF] opacity-20" />
                <span className="absolute text-xs uppercase tracking-widest text-white/20 mt-24">Live Stream Embed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Teaser */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl mb-16">LATEST <span className="text-primary">SOUNDS</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-card border border-white/5 rounded-2xl p-6 text-left group"
              >
                <div className="aspect-square bg-zinc-800 rounded-xl mb-6 overflow-hidden">
                  <img 
                    src={`https://picsum.photos/seed/music${i}/600/600`} 
                    alt="Album Art" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl mb-2">Track Title {i}</h3>
                <p className="text-white/40 text-sm mb-6 uppercase tracking-wider">Single • 2024</p>
                <div className="flex gap-4">
                  <Music size={18} className="text-primary" />
                  <Youtube size={18} className="text-white/40" />
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-16">
            <Link to="/music" className="text-primary font-bold flex items-center justify-center gap-2 hover:gap-4 transition-all">
              VIEW DISCOGRAPHY <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
