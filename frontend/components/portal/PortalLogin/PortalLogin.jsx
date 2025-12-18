"use client";

import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { Eye, EyeOff, Loader2, Mail, Lock, User } from 'lucide-react';

export default function PortalLogin({ onSuccess }) {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      if (mode === 'login') {
        await login(formData.email, formData.password);
        setSuccess('Login successful!');
      } else {
        await signup(formData.email, formData.password, formData.name);
        setSuccess('Account created successfully!');
      }
      
      // Redirect after short delay
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 1000);
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Tabs */}
      <div className="flex bg-white/5 rounded-xl p-1 mb-6">
        <button
          onClick={() => setMode('login')}
          className={`flex-1 py-3 rounded-lg font-medium transition-all ${
            mode === 'login'
              ? 'bg-emerald-500 text-white'
              : 'text-text-muted hover:text-white'
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setMode('signup')}
          className={`flex-1 py-3 rounded-lg font-medium transition-all ${
            mode === 'signup'
              ? 'bg-emerald-500 text-white'
              : 'text-text-muted hover:text-white'
          }`}
        >
          Sign Up
        </button>
      </div>

      {/* Form */}
      <div className="bg-white/5 backdrop-blur-sm border border-glass-border rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-2">
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-text-muted text-sm mb-6">
          {mode === 'login' 
            ? 'Sign in to save your reports and preferences'
            : 'Join the community to report incidents and track updates'
          }
        </p>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 text-sm">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-text-muted mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required={mode === 'signup'}
                className="w-full px-4 py-3 bg-white/10 border border-glass-border rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">
              <Mail className="w-4 h-4 inline mr-2" />
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 bg-white/10 border border-glass-border rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">
              <Lock className="w-4 h-4 inline mr-2" />
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                minLength={6}
                className="w-full px-4 py-3 pr-12 bg-white/10 border border-glass-border rounded-xl text-white placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:from-emerald-600 hover:to-blue-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {mode === 'login' ? 'Signing in...' : 'Creating account...'}
              </>
            ) : (
              mode === 'login' ? 'Sign In' : 'Create Account'
            )}
          </button>
        </form>
      </div>

      {/* Benefits */}
      <div className="mt-6 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
        <h3 className="text-emerald-400 font-medium mb-2">Benefits of signing in:</h3>
        <ul className="text-text-muted text-sm space-y-1">
          <li>• Your reports are saved with your name</li>
          <li>• Track the status of your submitted reports</li>
          <li>• Get personalized daily updates</li>
          <li>• Your comments are credited to you</li>
        </ul>
      </div>
    </div>
  );
}
