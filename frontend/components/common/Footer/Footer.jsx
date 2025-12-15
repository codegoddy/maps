/** @format */

// CSS removed

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-dark pt-20 pb-8 border-t border-glass-border relative z-10">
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
          <div className="footer-section">
            <h4 className="text-text-main text-sm uppercase tracking-wider font-semibold mb-6">Product</h4>
            <ul className="list-none p-0 m-0">
              <li className="mb-3">
                <a href="#features" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Features</a>
              </li>
              <li className="mb-3">
                <a href="#pricing" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Pricing</a>
              </li>
              <li className="mb-3">
                <a href="#integrations" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Integrations</a>
              </li>
              <li className="mb-3">
                <a href="#api" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">API</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="text-text-main text-sm uppercase tracking-wider font-semibold mb-6">Company</h4>
            <ul className="list-none p-0 m-0">
              <li className="mb-3">
                <a href="#about" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">About</a>
              </li>
              <li className="mb-3">
                <a href="#careers" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Careers</a>
              </li>
              <li className="mb-3">
                <a href="#contact" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Contact</a>
              </li>
              <li className="mb-3">
                <a href="#blog" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Blog</a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="text-text-main text-sm uppercase tracking-wider font-semibold mb-6">Support</h4>
            <ul className="list-none p-0 m-0">
              <li className="mb-3">
                <a href="#help" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Help Center</a>
              </li>
              <li className="mb-3">
                <a href="#docs" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Documentation</a>
              </li>
              <li className="mb-3">
                <a href="#status" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">System Status</a>
              </li>
              <li className="mb-3">
                <a href="#security" className="text-text-muted no-underline text-[0.95rem] transition-all duration-300 hover:text-primary hover:translate-x-0.5 hover:inline-block">Security</a>
              </li>
            </ul>
          </div>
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
