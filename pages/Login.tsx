import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Mail, Lock, Chrome, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PageRoute } from '../types';

const Login: React.FC = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulating API call
    setTimeout(() => {
      // Use the name provided in signup, or split email for login
      const displayName = isLoginMode ? email.split('@')[0] : name;
      login(email, displayName);
      setIsLoading(false);
      navigate(PageRoute.HOME);
    }, 1000);
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    await loginWithGoogle();
    setIsLoading(false);
    navigate(PageRoute.HOME);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1540544660431-987048f801e9?auto=format&fit=crop&w=1920&q=80" 
          alt="Herbs" 
          className="w-full h-full object-cover opacity-10 blur-sm"
        />
      </div>

      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-2xl relative z-10 mx-4 border border-emerald-100">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-unani-dark rounded-full mb-4 shadow-lg">
            <Leaf className="h-8 w-8 text-unani-gold" />
          </div>
          <h1 className="text-2xl font-serif font-bold text-unani-dark">Boxer Shifa Khana</h1>
          <p className="text-stone-500 text-sm mt-1">Karo Knockout Har Beemari Ko</p>
        </div>

        <h2 className="text-xl font-bold text-stone-800 mb-6 text-center">
          {isLoginMode ? 'Welcome Back' : 'Create Account'}
        </h2>

        <form onSubmit={handleEmailLogin} className="space-y-4">
          {!isLoginMode && (
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-primary focus:border-transparent outline-none transition-all"
                placeholder="Hakeem User"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-primary focus:border-transparent outline-none transition-all"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-primary focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-unani-dark text-white py-3 rounded-lg font-bold shadow-md hover:bg-emerald-900 transition-all flex items-center justify-center disabled:opacity-70"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                {isLoginMode ? 'Sign In' : 'Sign Up'} <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-grow border-t border-stone-200"></div>
          <span className="mx-4 text-xs text-stone-400 uppercase tracking-wider">Or continue with</span>
          <div className="flex-grow border-t border-stone-200"></div>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="w-full bg-white border border-stone-300 text-stone-700 py-3 rounded-lg font-semibold hover:bg-stone-50 transition-all flex items-center justify-center space-x-2"
        >
          {isLoading ? (
             <Loader2 className="h-5 w-5 animate-spin text-stone-400" />
          ) : (
            <>
              <Chrome className="h-5 w-5 text-red-500" /> 
              <span>Google</span>
            </>
          )}
        </button>

        <p className="mt-8 text-center text-sm text-stone-600">
          {isLoginMode ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLoginMode(!isLoginMode)}
            className="text-unani-gold font-bold hover:underline"
          >
            {isLoginMode ? 'Sign Up' : 'Log In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
