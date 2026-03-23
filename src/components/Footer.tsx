import React from 'react';
import { Link } from 'react-router-dom';
import { Twitch, Instagram, Twitter, Youtube, Music } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link to="/" className="text-3xl font-display font-bold tracking-tighter text-white mb-6 block">
              MACHALA<span className="text-primary">.</span>
            </Link>
            <p className="text-white/40 max-w-sm mb-8">
              The official digital hub for the Machala brand. Streaming, music, and combat sports centralized for the community.
            </p>
            <div className="flex gap-4">
              {[Twitch, Instagram, Twitter, Youtube, Music].map((Icon, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:text-primary transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Navigation</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/music" className="hover:text-primary transition-colors">Music</Link></li>
              <li><Link to="/events" className="hover:text-primary transition-colors">Events</Link></li>
              <li><Link to="/store" className="hover:text-primary transition-colors">Store</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><Link to="/booking" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/20 text-xs">
            © 2026 MACHALA OFFICIAL. ALL RIGHTS RESERVED.
          </p>
          <p className="text-white/20 text-xs flex items-center gap-1">
            DESIGNED FOR THE <span className="text-primary font-bold">MOVEMENT</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
