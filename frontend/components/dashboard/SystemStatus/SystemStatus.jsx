/** @format */

// CSS removed

const statusItems = [
  { name: "Database", status: "active", text: "Operational" },
  { name: "API Services", status: "active", text: "Operational" },
  { name: "Mobile App", status: "warning", text: "Minor Issues" },
  { name: "Reporting", status: "active", text: "Operational" },
];

export default function SystemStatus() {
  const getStatusColor = (status) => {
     switch(status) {
       case 'warning': return 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]';
       case 'error': return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
       default: return 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]';
     }
  };

  return (
    <section className="mt-8">
      <div className="bg-bg-card border border-glass-border rounded-2xl p-6">
        <h3 className="text-text-main text-lg font-semibold mb-6">System Status</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statusItems.map((item, index) => (
            <div className="flex items-center gap-3 p-4 bg-white/[0.03] rounded-xl" key={index}>
              <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor(item.status)}`}></span>
              <span className="text-text-main text-sm font-medium flex-1">{item.name}</span>
              <span className="text-text-muted text-xs">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
