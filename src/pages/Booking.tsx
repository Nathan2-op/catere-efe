import React from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, User, Send, Instagram, Twitter, Twitch } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export const BookingPage: React.FC = () => {
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const bookingData = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
      status: 'New',
      createdAt: new Date().toISOString()
    };

    try {
      await addDoc(collection(db, 'bookings'), bookingData);
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting booking:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl md:text-7xl mb-8">GET IN <br /><span className="text-primary">TOUCH</span></h1>
            <p className="text-white/50 text-xl mb-12 leading-relaxed max-w-lg">
              For business inquiries, press, or booking opportunities, please use the form or reach out via socials.
            </p>

            <div className="space-y-8 mb-16">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary transition-colors">
                  <Mail className="text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Email</p>
                  <p className="text-lg font-bold">mgmt@machala.com</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary transition-colors">
                  <MessageSquare className="text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40 mb-1">Press</p>
                  <p className="text-lg font-bold">press@machala.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              {[Instagram, Twitter, Twitch].map((Icon, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-black hover:border-primary transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-card border border-white/10 rounded-[2.5rem] p-8 md:p-12">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-8">
                  <Send className="text-primary" size={32} />
                </div>
                <h2 className="text-3xl font-bold mb-4">MESSAGE SENT</h2>
                <p className="text-white/50 max-w-xs mx-auto">
                  Thank you for reaching out. Management will review your inquiry and get back to you shortly.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-10 text-primary font-bold uppercase tracking-widest text-sm hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                      <input 
                        required
                        name="name"
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                      <input 
                        required
                        name="email"
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Subject</label>
                  <select name="subject" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option className="bg-zinc-900">Booking Inquiry</option>
                    <option className="bg-zinc-900">Press/Media</option>
                    <option className="bg-zinc-900">Partnership</option>
                    <option className="bg-zinc-900">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 ml-2">Message</label>
                  <textarea 
                    required
                    name="message"
                    rows={5}
                    placeholder="Tell us about your opportunity..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-black py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? 'SENDING...' : 'SEND MESSAGE'}
                  <Send size={20} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
