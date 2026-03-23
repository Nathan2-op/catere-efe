import React, { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';
import { motion } from 'motion/react';
import { LogIn, Shield } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-card border border-white/10 p-12 rounded-[2.5rem] text-center"
      >
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <Shield className="text-primary" size={40} />
        </div>
        <h1 className="text-4xl font-display font-bold mb-4">ADMIN ACCESS</h1>
        <p className="text-white/50 mb-10">
          Authorized personnel only. Please sign in with your official account.
        </p>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <button 
          onClick={handleLogin}
          className="w-full bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary transition-all"
        >
          <LogIn size={20} />
          SIGN IN WITH GOOGLE
        </button>
      </motion.div>
    </div>
  );
};
