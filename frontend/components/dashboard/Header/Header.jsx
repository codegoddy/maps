/** @format */

// CSS removed

export default function Header({ user = { name: "John Doe", initials: "JD", role: "Administrator" } }) {
  return (
    <header className="bg-black/80 backdrop-blur-[20px] border-b border-glass-border px-8 py-6 sticky top-0 z-[100]">
      <div className="flex justify-between items-center max-md:flex-col max-md:gap-4 max-md:items-start">
        <div>
          <h1 className="text-2xl font-bold text-text-main mb-1">Dashboard</h1>
          <p className="text-text-muted text-sm">
            Welcome back! Here&apos;s what&apos;s happening with your road
            management system.
          </p>
        </div>
        <div className="flex items-center gap-6 max-md:w-full max-md:justify-between">
          <button className="btn-primary py-2 px-6 text-sm">New Report</button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-semibold text-sm">
              <span>{user.initials}</span>
            </div>
            <div className="flex flex-col max-md:hidden">
              <span className="text-text-main font-medium text-sm">{user.name}</span>
              <span className="text-text-muted text-xs">{user.role}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
