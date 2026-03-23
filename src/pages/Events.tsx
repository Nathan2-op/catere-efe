import React from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Ticket, ExternalLink } from 'lucide-react';
import { EVENTS } from '../constants';

export const EventsPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <h1 className="text-5xl md:text-7xl mb-6">UPCOMING <span className="text-primary">EVENTS</span></h1>
          <p className="text-white/50 max-w-2xl text-lg">
            Catch Machala live in the ring or at exclusive appearances worldwide.
          </p>
        </header>

        <div className="space-y-8">
          {EVENTS.map((event) => (
            <motion.div 
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`relative overflow-hidden group rounded-3xl border ${
                event.type === 'fight' ? 'border-primary/50 bg-primary/5' : 'border-white/10 bg-card'
              }`}
            >
              <div className="p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      event.type === 'fight' ? 'bg-primary text-black' : 'bg-white/10 text-white'
                    }`}>
                      {event.type}
                    </span>
                    <span className="text-white/40 text-xs uppercase tracking-widest">
                      {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <h2 className="text-3xl md:text-4xl mb-6 group-hover:text-primary transition-colors">{event.title}</h2>
                  <div className="flex flex-wrap gap-6 text-white/60">
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-primary" />
                      <span>{new Date(event.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-primary" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-white text-black px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-primary transition-colors">
                    <Ticket size={20} />
                    GET TICKETS
                  </button>
                  <button className="border border-white/20 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:border-primary transition-colors">
                    DETAILS
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Past Events Placeholder */}
        <div className="mt-32 opacity-50">
          <h3 className="text-2xl mb-12 font-display uppercase tracking-widest">Past Appearances</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-card border border-white/5 p-6 rounded-2xl grayscale">
                <p className="text-xs text-white/40 mb-2">MARCH 2024</p>
                <h4 className="text-lg font-bold mb-4">Global Press Tour</h4>
                <p className="text-sm text-white/40">London, UK</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
