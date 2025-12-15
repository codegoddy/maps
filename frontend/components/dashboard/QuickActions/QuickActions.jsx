// CSS removed

const actions = [
  { label: "New Inspection" },
  { label: "Schedule Maintenance" },
  { label: "Report Issue" },
  { label: "View Reports" },
  { label: "Analytics" },
  { label: "Team Management" },
];

export default function QuickActions() {
  return (
    <section className="bg-bg-card border border-glass-border rounded-2xl p-6">
      <div className="mb-6">
        <h2 className="text-text-main text-lg font-semibold">Quick Actions</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <button className="flex flex-col items-center gap-3 p-5 bg-white/[0.03] border border-glass-border rounded-xl cursor-pointer transition-all duration-300 hover:bg-primary/10 hover:border-primary/30 hover:-translate-y-0.5 group" key={index}>
            <span className="text-text-main text-xs font-medium text-center">{action.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
