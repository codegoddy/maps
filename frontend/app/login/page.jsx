"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import Logo from "../../components/common/Logo/Logo";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");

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
    // Clear API error when user types
    if (apiError) setApiError("");
  };

  const validateForm = () => {
    const newErrors = {};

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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setApiError("");

    try {
      const response = await login(formData.email, formData.password);
      
      // Redirect based on user role
      if (response.user?.role === "admin") {
        router.push("/dashboard");
      } else {
        router.push("/portal/overview");
      }
    } catch (err) {
      setApiError(err.message || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-bg-dark bg-radial-gradient-hero">
      <div className="w-full max-w-[420px] bg-bg-card border border-glass-border rounded-3xl p-10 backdrop-blur-[20px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <Logo />
          </div>
          <h1 className="text-text-main text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-text-muted text-sm">Sign in to your account to continue</p>
        </div>

        {apiError && (
          <div className="mb-6 p-4 bg-danger/10 border border-danger/30 rounded-xl text-danger text-sm text-center">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-text-main text-sm font-medium">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3.5 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 focus:shadow-[0_0_0_4px_rgba(249,115,22,0.1)] disabled:opacity-50 disabled:cursor-not-allowed ${errors.email ? "border-danger bg-danger/5" : ""}`}
              placeholder="Enter your email"
            />
            {errors.email && (
              <span className="text-danger text-xs">{errors.email}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-text-main text-sm font-medium">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                className={`w-full px-4 py-3.5 pr-12 bg-white/5 border border-glass-border rounded-xl text-text-main text-sm transition-all duration-300 placeholder:text-text-muted/50 focus:outline-none focus:border-primary focus:bg-primary/5 focus:shadow-[0_0_0_4px_rgba(249,115,22,0.1)] disabled:opacity-50 disabled:cursor-not-allowed ${errors.password ? "border-danger bg-danger/5" : ""}`}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main transition-colors duration-200"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <span className="text-danger text-xs">{errors.password}</span>
            )}
          </div>

          <div className="flex justify-between items-center">
            <label className="flex items-center gap-2 text-text-muted text-sm cursor-pointer">
              <input type="checkbox" name="remember" className="w-4 h-4 accent-primary border-glass-border bg-white/5" />
              Remember me
            </label>
            <a href="#forgot" className="text-primary text-sm no-underline transition-colors duration-300 hover:text-primary-dark">
              Forgot password?
            </a>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-3.5 border-none rounded-xl text-base font-semibold cursor-pointer transition-all duration-300 bg-primary text-white shadow-[0_4px_15px_rgba(249,115,22,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(249,115,22,0.4)] hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[0_4px_15px_rgba(249,115,22,0.3)] flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-glass-border">
          <p className="text-text-muted text-sm">
            Don&apos;t have an account? <Link href="/signup" className="text-primary no-underline font-semibold transition-colors duration-300 hover:text-primary-dark">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
