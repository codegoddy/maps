/** @format */

import Link from "next/link";
import Logo from "../Logo/Logo";
// CSS removed

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-0 right-0 z-[1000] px-6 md:top-0 md:p-0">
      <div className="max-w-[1280px] mx-auto px-8 py-4 flex justify-between items-center bg-black/80 backdrop-blur-[16px] border border-glass-border rounded-[100px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] md:rounded-0 md:p-4 md:border-b md:border-glass-border md:border-x-0 md:border-t-0">
        <div className="flex items-center">
          <Logo />
        </div>
        <div className="flex items-center gap-10 md:gap-4">
          <Link href="/login" className="text-text-muted no-underline font-medium text-base transition-all duration-300 relative group hover:text-text-main">
            Login
            <span className="absolute w-0 h-[2px] bg-primary -bottom-1 left-0 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/signup" className="text-text-muted no-underline font-medium text-base transition-all duration-300 relative group hover:text-text-main md:hidden">
            Sign Up
             <span className="absolute w-0 h-[2px] bg-primary -bottom-1 left-0 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link href="/login" className="bg-primary text-white px-7 py-3 rounded-[2rem] no-underline font-semibold text-[0.95rem] transition-all duration-300 shadow-glow-primary hover:-translate-y-0.5 hover:shadow-glow-primary-hover hover:bg-primary-dark">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
