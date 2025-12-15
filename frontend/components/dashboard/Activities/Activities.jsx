const activities = [
  {
    title: "Road inspection completed",
    description: "Highway A1 - Section 3 inspection completed successfully",
    time: "2 hours ago",
  },
  {
    title: "Maintenance scheduled",
    description: "Routine maintenance scheduled for Bridge B2",
    time: "4 hours ago",
  },
  {
    title: "New issue reported",
    description: "Pothole reported on Main Street - requires immediate attention",
    time: "6 hours ago",
  },
  {
    title: "Project milestone reached",
    description: "City Center renovation project reached 75% completion",
    time: "1 day ago",
  },
];

export default function Activities() {
  return (
    <section className="bg-bg-card border border-glass-border rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-text-main text-lg font-semibold">Recent Activities</h2>
        <button className="bg-transparent border border-glass-border text-text-muted px-4 py-2 rounded-lg text-xs cursor-pointer transition-all duration-300 hover:bg-white/5 hover:text-text-main">
          View All
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {activities.map((activity, index) => (
          <div className="flex items-start gap-3 p-3 bg-white/[0.03] border border-glass-border rounded-xl transition-all duration-300 hover:bg-white/5" key={index}>
            <div className="flex-1">
              <h3 className="text-text-main text-sm font-semibold mb-1">{activity.title}</h3>
              <p className="text-text-muted text-xs mb-2">{activity.description}</p>
              <span className="text-primary text-xs font-medium">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
