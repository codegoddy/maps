import Logo from "../../common/Logo/Logo";

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "news", label: "News" },
  { id: "roads", label: "Roads" },
  { id: "maintenance", label: "Maintenance" },
  { id: "improvements", label: "Improvements" },
  { id: "reports", label: "Reports" },
  { id: "analytics", label: "Analytics" },
  { id: "settings", label: "Settings" },
];

export default function Sidebar({ activeSection, setActiveSection, onLogout }) {
  return (
    <aside className="w-[60px] md:w-[260px] bg-bg-dark border-r border-glass-border flex flex-col h-screen fixed left-0 top-0 transition-all duration-300 z-50">
      <div className="p-6 border-b border-glass-border flex justify-center md:justify-start">
        <div className="flex items-center">
          <Logo size="small" />
        </div>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="list-none p-0 m-0">
          {navItems.map((item) => (
            <li key={item.id} className="mx-3 my-1">
              <button 
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 border-none text-sm rounded-lg cursor-pointer transition-all duration-300 justify-center md:justify-start ${
                  activeSection === item.id 
                    ? "bg-primary/10 text-primary border border-primary/30" 
                    : "bg-transparent text-text-muted hover:bg-white/5 hover:text-text-main"
                }`}
              >
                <span className="hidden md:inline">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-glass-border">
        <button 
          onClick={onLogout} 
          className="w-full flex items-center gap-3 px-4 py-3 border-none bg-transparent text-text-muted text-sm rounded-lg cursor-pointer transition-all duration-300 hover:bg-red-500/10 hover:text-danger justify-center md:justify-start"
        >
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </aside>
  );
}
