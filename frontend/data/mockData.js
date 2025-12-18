export const roadNews = [
  {
    id: 1,
    title: "Major Pothole on Highway 42",
    status: "Critical",
    location: "Highway 42, Mile marker 12",
    description: "Deep pothole reported causing tire damage. Crews dispatched for emergency repair.",
    date: "2025-12-15",
    type: "Bad Road"
  },
  {
    id: 2,
    title: "Main St. Resurfacing",
    status: "In Progress",
    location: "Main St, Downtown",
    description: "Scheduled resurfacing work. Expect delays and detours.",
    date: "2025-12-14",
    type: "Construction"
  },
  {
    id: 3,
    title: "Bridge Maintenance",
    status: "Scheduled",
    location: "Westside Bridge",
    description: "Routine bridge inspection and maintenance.",
    date: "2025-12-20",
    type: "Maintenance"
  },
  {
    id: 4,
    title: "Flooding on Coastal Road",
    status: "Warning",
    location: "Coastal Rd, Section B",
    description: "Water accumulation due to high tides. Drive with caution.",
    date: "2025-12-15",
    type: "Bad Road"
  },
  {
    id: 5,
    title: "New Traffic Light Installation",
    status: "Completed",
    location: "5th Ave & Oak St",
    description: "Installation of new smart traffic lights completed.",
    date: "2025-12-10",
    type: "Construction"
  }
];

export const maintenanceTasks = [
  {
    id: 1,
    task: "Repair Traffic Lights at 5th Ave",
    status: "In Progress",
    assignedTeam: "Alpha Squad",
    priority: "High",
    dueDate: "2025-12-16",
    description: "Fixing signal synchronization and replacing damaged bulbs."
  },
  {
    id: 2,
    task: "Pothole Filling on Highway 101",
    status: "Scheduled",
    assignedTeam: "Road Crew B",
    priority: "Medium",
    dueDate: "2025-12-18",
    description: "Patching multiple potholes reported near mile marker 45."
  },
  {
    id: 3,
    task: "Sidewalk Inspection - Downtown",
    status: "Completed",
    assignedTeam: "City Inspectors",
    priority: "Low",
    dueDate: "2025-12-14",
    description: "Annual safety inspection of downtown sidewalks."
  },
  {
    id: 4,
    task: "Drainage Cleaning Sector 7",
    status: "In Progress",
    assignedTeam: "Maintenance Bravo",
    priority: "High",
    dueDate: "2025-12-15",
    description: "Clearing storm drains to prevent flooding."
  },
  {
    id: 5,
    task: "Guardrail Replacement",
    status: "Scheduled",
    assignedTeam: "Contractors Inc.",
    priority: "Medium",
    dueDate: "2025-12-22",
    description: "Replacing damaged guardrails on the North Bridge."
  }
];

export const realtimeReports = [
  { id: 1, user: "Sarah J.", type: "Accident", location: "Hwy 5 Near Exit 3", timestamp: "10 mins ago", status: "New" },
  { id: 2, user: "Mike T.", type: "Traffic Jam", location: "Downtown Square", timestamp: "25 mins ago", status: "Verified" },
  { id: 3, user: "Anonymous", type: "Hazard", location: "River Road", timestamp: "1 hour ago", status: "Investigating" },
  { id: 4, user: "Police Dispatch", type: "Road Closure", location: "Main Bridge", timestamp: "2 hours ago", status: "Confirmed" },
];

export const analyticsData = [
  { label: "Weekly Incidents", value: "124", change: "+12%", color: "text-blue-400" },
  { label: "Resolved Cases", value: "85%", change: "+5%", color: "text-green-400" },
  { label: "Avg Response Time", value: "45m", change: "-10m", color: "text-yellow-400" },
  { label: "User Reports", value: "312", change: "+24%", color: "text-purple-400" },
];

export const weatherData = {
  current: { temp: "72°F", condition: "Partly Cloudy", wind: "12 mph NW", humidity: "45%" },
  forecast: [
    { day: "Tomorrow", temp: "75°F", condition: "Sunny" },
    { day: "Wed", temp: "68°F", condition: "Rain" },
    { day: "Thu", temp: "70°F", condition: "Cloudy" },
  ]
};

export const dashboardStats = [
  { title: "Total Roads", value: "1,247", change: "+12 this month", changeType: "positive" },
  { title: "Active Projects", value: "23", change: "5 in progress", changeType: "neutral" },
  { title: "Issues Reported", value: "8", change: "3 high priority", changeType: "negative" },
  { title: "Completed Tasks", value: "156", change: "+23 this week", changeType: "positive" },
];

export const systemStats = [
  { label: "Total Roads Repaired", value: "842", change: "+15%", status: "positive" },
  { label: "Budget Utilization", value: "$4.2M", change: "92%", status: "neutral" },
  { label: "Avg Repair Time", value: "3.5 Days", change: "-12%", status: "positive" },
  { label: "Pending Requests", value: "48", change: "+5%", status: "negative" }
];

export const predictions = [
  { region: "North District", risk: "High", degradation: "85%", predictedIssue: "Pothole Clusters within 30 days" },
  { region: "Coastal Hwy", risk: "Medium", degradation: "65%", predictedIssue: "Erosion risk due to upcoming storms" },
  { region: "Downtown", risk: "Low", degradation: "20%", predictedIssue: "Minor wear, scheduled maintenance sufficient" },
  { region: "Industrial Park", risk: "High", degradation: "78%", predictedIssue: "Heavy load fatigue, structural check needed" }
];

export const monthlyData = [45, 52, 38, 65, 48, 59, 72, 85, 91, 76, 88, 95];

export const liveAlerts = [
  "Accident reported on I-95 Southbound - Expect Delays",
  "Construction starting on Elm St. - Road Closed",
  "Flash Flood Warning for Coastal Areas until 6 PM",
  "Traffic lights restored at 5th & Main",
  "Debris reported on Highway 42 near Exit 10",
];

export const userSubmittedReports = [
  {
    id: 1,
    title: "Cracked Pavement on Oak Street",
    type: "Bad Road",
    location: "Oak St, Block 15",
    description: "Multiple cracks forming across the road surface",
    severity: "Medium",
    submittedBy: "John Doe",
    submittedAt: "2025-12-15 09:30 AM",
    status: "Pending Review",
    image: null
  },
  {
    id: 2,
    title: "Missing Street Sign",
    type: "Safety Hazard",
    location: "Pine Ave & 3rd St",
    description: "Stop sign missing at intersection",
    severity: "High",
    submittedBy: "Jane Smith",
    submittedAt: "2025-12-14 02:15 PM",
    status: "Under Investigation",
    image: null
  },
  {
    id: 3,
    title: "Pothole Cluster",
    type: "Bad Road",
    location: "Highway 101, Mile 23",
    description: "Several deep potholes causing vehicle damage",
    severity: "High",
    submittedBy: "Mike Johnson",
    submittedAt: "2025-12-13 11:45 AM",
    status: "Scheduled for Repair",
    image: null
  },
  {
    id: 4,
    title: "Faded Road Markings",
    type: "Maintenance",
    location: "Main St, Downtown",
    description: "Lane markings barely visible, needs repainting",
    severity: "Low",
    submittedBy: "Sarah Williams",
    submittedAt: "2025-12-12 04:20 PM",
    status: "Pending Review",
    image: null
  }
];
