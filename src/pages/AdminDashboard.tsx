import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc, updateDoc, deleteDoc, doc, Timestamp } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { motion } from 'motion/react';
import { 
  Music, Calendar, ShoppingBag, MessageSquare, Radio, Settings, 
  Plus, Trash2, Edit2, Check, X, LogOut, LayoutDashboard 
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';

export const AdminDashboard: React.FC = () => {
  const { user, role, loading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState<any>({
    music: [],
    events: [],
    products: [],
    bookings: [],
    streams: []
  });

  useEffect(() => {
    if (!loading && !user) navigate('/admin/login');
    if (!loading && user && !role) {
        // Not authorized
    }
  }, [user, loading, role, navigate]);

  useEffect(() => {
    if (!user) return;

    const collections = ['music', 'events', 'products', 'bookings', 'streams'];
    const unsubscribes = collections.map(col => {
      const q = query(collection(db, col));
      return onSnapshot(q, (snapshot) => {
        setData((prev: any) => ({
          ...prev,
          [col]: snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        }));
      }, (error) => {
        console.error(`Error fetching ${col}:`, error);
      });
    });

    return () => unsubscribes.forEach(unsub => unsub());
  }, [user]);

  const handleLogout = () => signOut(auth);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-card flex flex-col">
        <div className="p-8">
          <h1 className="text-xl font-display font-bold tracking-tighter">MACHALA ADMIN</h1>
          <p className="text-[10px] text-primary uppercase tracking-widest mt-1">{role}</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'streams', label: 'Streams', icon: Radio },
            { id: 'music', label: 'Music', icon: Music },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'products', label: 'Merch', icon: ShoppingBag },
            { id: 'bookings', label: 'Bookings', icon: MessageSquare },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id ? 'bg-primary text-black' : 'text-white/50 hover:bg-white/5'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-12">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-display font-bold uppercase">{activeTab}</h2>
            <p className="text-white/40 mt-2">Manage your site content and business inquiries.</p>
          </div>
          {activeTab !== 'overview' && activeTab !== 'bookings' && activeTab !== 'settings' && (
            <button className="bg-white text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary transition-all">
              <Plus size={20} />
              ADD NEW
            </button>
          )}
        </header>

        {activeTab === 'overview' && <Overview data={data} />}
        {activeTab === 'bookings' && <BookingsList bookings={data.bookings} />}
        {/* Other tabs would be implemented similarly */}
        {activeTab !== 'overview' && activeTab !== 'bookings' && (
          <div className="bg-card border border-white/10 rounded-3xl p-12 text-center">
            <p className="text-white/40">Management interface for {activeTab} is coming soon.</p>
          </div>
        )}
      </main>
    </div>
  );
};

const Overview = ({ data }: { data: any }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {[
      { label: 'Total Tracks', value: data.music.length, icon: Music, color: 'text-blue-500' },
      { label: 'Upcoming Events', value: data.events.length, icon: Calendar, color: 'text-primary' },
      { label: 'Merch Items', value: data.products.length, icon: ShoppingBag, color: 'text-orange-500' },
      { label: 'New Bookings', value: data.bookings.filter((b: any) => b.status === 'New').length, icon: MessageSquare, color: 'text-purple-500' },
    ].map((stat, i) => (
      <div key={i} className="bg-card border border-white/10 p-8 rounded-3xl">
        <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${stat.color}`}>
          <stat.icon size={24} />
        </div>
        <p className="text-white/40 text-sm uppercase tracking-widest mb-1">{stat.label}</p>
        <p className="text-4xl font-display font-bold">{stat.value}</p>
      </div>
    ))}
  </div>
);

const BookingsList = ({ bookings }: { bookings: any[] }) => (
  <div className="bg-card border border-white/10 rounded-3xl overflow-hidden">
    <table className="w-full text-left">
      <thead>
        <tr className="border-b border-white/5 text-[10px] uppercase tracking-[0.2em] text-white/30">
          <th className="px-8 py-6">Name</th>
          <th className="px-8 py-6">Subject</th>
          <th className="px-8 py-6">Date</th>
          <th className="px-8 py-6">Status</th>
          <th className="px-8 py-6 text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-white/5">
        {bookings.map((booking) => (
          <tr key={booking.id} className="hover:bg-white/[0.02] transition-colors">
            <td className="px-8 py-6">
              <p className="font-bold">{booking.name}</p>
              <p className="text-xs text-white/40">{booking.email}</p>
            </td>
            <td className="px-8 py-6 text-sm text-white/70">{booking.subject}</td>
            <td className="px-8 py-6 text-sm text-white/40">{new Date(booking.createdAt).toLocaleDateString()}</td>
            <td className="px-8 py-6">
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                booking.status === 'New' ? 'bg-primary/20 text-primary' : 'bg-white/10 text-white/50'
              }`}>
                {booking.status}
              </span>
            </td>
            <td className="px-8 py-6 text-right">
              <button className="p-2 hover:text-primary transition-colors"><Edit2 size={18} /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    {bookings.length === 0 && (
      <div className="p-20 text-center text-white/20 uppercase tracking-widest text-sm">
        No bookings yet
      </div>
    )}
  </div>
);
