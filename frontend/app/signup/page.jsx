"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "../../components/common/Logo/Logo";

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = "Full name is required";
    } else if (formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Sign up attempt:", formData);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-bg-dark bg-radial-gradient-hero">
      <div className="w-full max-w-[420px] bg-bg-card border border-glass-border rounded-3xl p-10 backdrop-blur-[20px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <Logo />
          </div>
          <h1 className="text-text-main text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-text-muted text-sm">Join us to start managing roads efficiently</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-text-main text-sm font-medium">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-3.5 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 focus:shadow-[0_0_0_4px_rgba(249,115,22,0.1)] ${errors.name ? "border-danger bg-danger/5" : ""}`}
              placeholder="Enter your full name"
            />
            {errors.name && (
              <span className="text-danger text-xs">{errors.name}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-text-main text-sm font-medium">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3.5 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 focus:shadow-[0_0_0_4px_rgba(249,115,22,0.1)] ${errors.email ? "border-danger bg-danger/5" : ""}`}
              placeholder="Enter your email"
            />
            {errors.email && (
              <span className="text-danger text-xs">{errors.email}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-text-main text-sm font-medium">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-3.5 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 focus:shadow-[0_0_0_4px_rgba(249,115,22,0.1)] ${errors.password ? "border-danger bg-danger/5" : ""}`}
              placeholder="Create a password"
            />
            {errors.password && (
              <span className="text-danger text-xs">{errors.password}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="confirmPassword" className="text-text-main text-sm font-medium">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full px-4 py-3.5 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 focus:shadow-[0_0_0_4px_rgba(249,115,22,0.1)] ${errors.confirmPassword ? "border-danger bg-danger/5" : ""}`}
              placeholder="Confirm your password"
            />
            {errors.confirmPassword && (
              <span className="text-danger text-xs">{errors.confirmPassword}</span>
            )}
          </div>

          <div className="flex justify-between items-center">
            <label className="flex items-center gap-2 text-text-muted text-sm cursor-pointer">
              <input type="checkbox" name="terms" required className="w-4 h-4 accent-primary border-glass-border bg-white/5" />
              <span>I agree to the{" "}
              <a href="#terms" className="text-primary text-sm no-underline transition-colors duration-300 hover:text-primary-dark">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#privacy" className="text-primary text-sm no-underline transition-colors duration-300 hover:text-primary-dark">
                Privacy Policy
              </a></span>
            </label>
          </div>

          <button type="submit" className="w-full py-3.5 border-none rounded-xl text-base font-semibold cursor-pointer transition-all duration-300 bg-primary text-white shadow-[0_4px_15px_rgba(249,115,22,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(249,115,22,0.4)] hover:bg-primary-dark">
            Create Account
          </button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-glass-border">
          <p className="text-text-muted text-sm">
            Already have an account? <Link href="/login" className="text-primary no-underline font-semibold transition-colors duration-300 hover:text-primary-dark">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
