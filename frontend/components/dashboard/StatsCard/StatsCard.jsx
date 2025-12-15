/** @format */

// CSS removed

export default function StatsCard({ icon, title, value, change, changeType = "positive" }) {
  const getChangeColor = () => {
    switch(changeType) {
      case 'negative': return 'text-red-500';
      case 'neutral': return 'text-amber-500';
      default: return 'text-emerald-500';
    }
  };

  return (
    <div className="bg-bg-card border border-glass-border rounded-2xl p-4 md:p-6 flex items-start gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg w-full max-w-full">
      <div className="flex-1 min-w-0">
        <h3 className="text-text-muted text-xs md:text-sm font-medium mb-2 truncate">{title}</h3>
        <div className="text-2xl md:text-3xl font-bold text-text-main mb-1 truncate">{value}</div>
        <span className={`text-xs font-medium ${getChangeColor()}`}>{change}</span>
      </div>
    </div>
  );
}
