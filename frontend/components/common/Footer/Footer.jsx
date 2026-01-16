/** @format */

// CSS removed

/** @format */

// CSS removed

"use client";

import { useState, useEffect } from 'react';
import { apiRequest } from '../../../lib/api';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await apiRequest('/api/settings/footer');
        if (data && data.sections) {
          setSections(data.sections);
        }
      } catch (err) {
        console.error("Failed to fetch footer settings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // Default sections if loading or error
  const defaultSections = [
    {
      title: "Product",
      links: [
        { label: "Features", url: "#features" },
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About", url: "#about" },
        { label: "Contact", url: "#contact" },
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", url: "#help" },
      ]
    }
  ];

  const displaySections = sections.length > 0 ? sections : defaultSections;

  return (
    <footer className="bg-bg-dark pt-20 pb-8 border-t border-glass-border relative z-10 w-full">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-16 mb-16">
          <div className="footer-section">
            <div className="mb-6">
              <span className="text-xl font-bold text-text-main">Road Incident</span>
            </div>
            <p className="text-text-muted leading-relaxed max-w-[320px]">
              Streamlining road management for safer infrastructure worldwide.
            </p>
          </div>
          
          {displaySections.map((section, index) => (
            <div className="footer-section" key={index}>
              <h4 className="text-text-main text-sm uppercase tracking-wider font-semibold mb-6">{section.title}</h4>
              <ul className="list-none p-0 m-0">
                {section.links.map((link, linkIndex) => (
                  <li className="mb-3" key={linkIndex}>
                    <a href={link.url} className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-glass-border text-center md:text-left gap-6 md:gap-0">
          <p className="text-text-muted text-sm">&copy; {currentYear} Road Incident. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#privacy" className="text-text-muted no-underline text-sm transition-all duration-300 hover:text-primary">Privacy Policy</a>
            <a href="#terms" className="text-text-muted no-underline text-sm transition-all duration-300 hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
