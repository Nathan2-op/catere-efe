import React from 'react';
import { motion } from 'motion/react';
import { Music, Youtube, ExternalLink } from 'lucide-react';
import { TRACKS } from '../constants';

export const MusicPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <h1 className="text-5xl md:text-7xl mb-6">DISCOGRAPHY</h1>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            From "Machala" to the latest drops. Stream the sound of the movement.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Featured Track */}
          <div className="lg:col-span-2 bg-card border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center">
            <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/featured/800/800" 
                alt="Featured Track" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1">
              <span className="text-primary text-sm font-bold uppercase tracking-[0.3em] mb-4 block">Latest Release</span>
              <h2 className="text-4xl md:text-6xl mb-6">MACHALA</h2>
              <p className="text-white/60 text-lg mb-8 leading-relaxed">
                The anthem that started it all. Available now on all major streaming platforms.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-primary hover:text-black transition-colors">
                  <Music size={20} />
                  LISTEN ON SPOTIFY
                </button>
                <button className="border border-white/20 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:border-primary transition-colors">
                  <Youtube size={20} />
                  WATCH VIDEO
                </button>
              </div>
            </div>
          </div>

          {/* Track List */}
          <div className="space-y-6">
            <h3 className="text-2xl mb-8 font-display">RECENT TRACKS</h3>
            {TRACKS.map((track) => (
              <div key={track.id} className="bg-white/5 hover:bg-white/10 transition-colors p-6 rounded-2xl flex items-center justify-between group">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-zinc-800 rounded-lg flex items-center justify-center text-primary font-bold">
                    {track.type === 'spotify' ? <Music size={24} /> : <Youtube size={24} />}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{track.title}</h4>
                    <p className="text-white/40 text-sm uppercase tracking-wider">{track.type}</p>
                  </div>
                </div>
                <button className="p-3 rounded-full bg-white/5 group-hover:bg-primary group-hover:text-black transition-all">
                  <ExternalLink size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* Video Section */}
          <div className="bg-card border border-white/10 rounded-3xl p-8">
            <h3 className="text-2xl mb-8 font-display">FEATURED VIDEO</h3>
            <div className="aspect-video bg-black rounded-xl overflow-hidden">
              {/* YouTube Embed Placeholder */}
              <div className="w-full h-full flex items-center justify-center bg-zinc-900 relative">
                <Youtube size={48} className="text-red-600 opacity-50" />
                <span className="absolute bottom-4 text-[10px] uppercase tracking-widest text-white/20">Video Embed Placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
