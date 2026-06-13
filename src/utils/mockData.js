// Mock data for the HR, Manager, and Employee dashboards

// --- 1. HR ADMIN VIEW DATA ---
export const hrStats = [
  {
    id: "total-employees",
    title: "Total Employees",
    value: "1,250",
    trend: "+3.2% from last month",
    trendType: "up",
    color: "blue",
  },
  {
    id: "avg-hr-score",
    title: "Average HR Score",
    value: "62%",
    trend: "-0.8% from last month",
    trendType: "down",
    color: "yellow",
  },
  {
    id: "on-leave",
    title: "On Leave Today",
    value: "120",
    trend: "+5.4% from last month",
    trendType: "up",
    color: "purple",
  },
  {
    id: "open-positions",
    title: "Open Positions",
    value: "1,250",
    trend: "+2.1% from last month",
    trendType: "up",
    color: "green",
  },
];

export const departmentPerformance = [
  { name: "Engineering", percentage: 87, color: "#3b82f6" },
  { name: "Marketing", percentage: 74, color: "#8b5cf6" },
  { name: "Sales", percentage: 91, color: "#22d3ee" }, // cyan / light blue
  { name: "Design", percentage: 68, color: "#f59e0b" },
  { name: "Support", percentage: 79, color: "#ef4444" },
];

export const hrKpiDistribution = [
  { label: "Achievement", value: 41, color: "#3b82f6" },
  { label: "Development", value: 23, color: "#8b5cf6" },
  { label: "Compliance", value: 19, color: "#10b981" },
  { label: "Google", value: 18, color: "#f59e0b" },
];

export const hrPerformanceTrend = [
  { month: "Jan", score: 58 },
  { month: "Feb", score: 62 },
  { month: "Mar", score: 60 },
  { month: "Apr", score: 66 },
  { month: "May", score: 63 },
  { month: "Jun", score: 72 },
  { month: "Jul", score: 70 },
  { month: "Aug", score: 76 },
];

export const employeesList = [
  {
    id: "AJ",
    name: "Alice Johnson",
    department: "Engineering",
    salary: "$85,000",
    email: "alice@company.com",
    status: "Active",
    startDate: "12 Jan 2022",
    color: "#3b82f6",
  },
  {
    id: "MT",
    name: "Mark Thompson",
    department: "Sales",
    salary: "$78,000",
    email: "mark@company.com",
    status: "Active",
    startDate: "03 Mar 2021",
    color: "#8b5cf6",
  },
  {
    id: "SK",
    name: "Sara Kim",
    department: "Design",
    salary: "$82,000",
    email: "sara@company.com",
    status: "On Leave",
    startDate: "18 Jul 2020",
    color: "#10b981",
  },
  {
    id: "DC",
    name: "David Chen",
    department: "Marketing",
    salary: "$71,000",
    email: "david@company.com",
    status: "Active",
    startDate: "25 Sep 2023",
    color: "#f59e0b",
  },
  {
    id: "PP",
    name: "Priya Patel",
    department: "Support",
    salary: "$64,000",
    email: "priya@company.com",
    status: "Active",
    startDate: "07 Feb 2022",
    color: "#ef4444",
  },
];

export const actionQueueItems = [
  {
    id: "aq-1",
    type: "Approve Leave Request",
    target: "Sara Kim",
    time: "2h ago",
    badgeColor: "#fbbf24", // Yellow
  },
  {
    id: "aq-2",
    type: "Review Performance",
    target: "The New Hire",
    time: "4h ago",
    badgeColor: "#3b82f6", // Blue
  },
  {
    id: "aq-3",
    type: "Onboarding Checklist",
    target: "David Chen",
    time: "Yesterday",
    badgeColor: "#10b981", // Green
  },
  {
    id: "aq-4",
    type: "Contract Renewal",
    target: "Priya Patel",
    time: "Yesterday",
    badgeColor: "#ec4899", // Pink
  },
];

// --- 2. TEAM VIEW (MANAGER VIEW) DATA ---
export const managerTeamOverview = {
  teamName: "Engineering Team 🧑‍✈️",
  period: "Q2 2024",
  description: "5 direct reports - You can only view your team's data",
  avgTeamScore: 79,
  trend: "+5.2% this quarter",
};

export const managerStats = [
  {
    id: "team-members",
    title: "Team Members",
    value: "5",
    trend: "+1 this quarter",
    trendType: "up",
    color: "blue",
  },
  {
    id: "avg-performance",
    title: "Avg Performance",
    value: "79%",
    trend: "+5.2% vs last quarter",
    trendType: "up",
    color: "green",
  },
  {
    id: "kpi-completion",
    title: "KPI Completion",
    value: "73%",
    trend: "+3.1% this month",
    trendType: "up",
    color: "purple",
  },
  {
    id: "on-leave-team",
    title: "On Leave",
    value: "1",
    trend: "0 vs last week",
    trendType: "neutral",
    color: "yellow",
  },
];

export const teamMemberPerformance = [
  { id: "AJ", initials: "AJ", name: "Alice Johnson", score: 82 },
  { id: "MT", initials: "MT", name: "Mark Thompson", score: 91 },
  { id: "SK", initials: "SK", name: "Sara Kim", score: 68 },
  { id: "DC", initials: "DC", name: "David Chen", score: 71 },
  { id: "PP", initials: "PP", name: "Priya Patel", score: 79 },
];

export const teamCompetencies = [
  { subject: "Delivery", value: 85, fullMark: 100 },
  { subject: "Quality", value: 80, fullMark: 100 },
  { subject: "Collaboration", value: 75, fullMark: 100 },
  { subject: "Communication", value: 70, fullMark: 100 },
  { subject: "Initiative", value: 82, fullMark: 100 },
];

export const teamTrendData = [
  { month: "Jan", score: 62 },
  { month: "Feb", score: 65 },
  { month: "Mar", score: 64 },
  { month: "Apr", score: 68 },
  { month: "May", score: 67 },
  { month: "Jun", score: 72 },
];

export const myTeamList = [
  {
    id: "AJ",
    name: "Alice Johnson",
    role: "Senior Engineer",
    performance: 82,
    kpiScore: "74%",
    status: "Active",
    color: "#3b82f6",
  },
  {
    id: "MT",
    name: "Mark Thompson",
    role: "Sales Lead",
    performance: 91,
    kpiScore: "88%",
    status: "Active",
    color: "#10b981",
  },
  {
    id: "SK",
    name: "Sara Kim",
    role: "UX Designer",
    performance: 68,
    kpiScore: "60%",
    status: "On Leave",
    color: "#8b5cf6",
  },
  {
    id: "DC",
    name: "David Chen",
    role: "Marketing Specialist",
    performance: 71,
    kpiScore: "65%",
    status: "Active",
    color: "#f59e0b",
  },
  {
    id: "PP",
    name: "Priya Patel",
    role: "Support Lead",
    performance: 74,
    kpiScore: "70%",
    status: "Active",
    color: "#ef4444",
  },
];

// --- 3. EMPLOYEE VIEW DATA ---
export const employeeOverview = {
  name: "Alice Johnson 👋",
  department: "Engineering",
  period: "Here's your performance snapshot for Q2 2024",
  performanceScore: 82,
  trend: "+4.2% this quarter",
};

export const employeeStats = [
  {
    id: "emp-performance",
    title: "Overall Performance",
    value: "82%",
    trend: "+4.2% vs last quarter",
    trendType: "up",
    color: "blue",
  },
  {
    id: "emp-kpi",
    title: "KPI Completion",
    value: "74%",
    trend: "+6.1% this month",
    trendType: "up",
    color: "green",
  },
  {
    id: "emp-reviews",
    title: "Pending Reviews",
    value: "3",
    trend: "-1 from last cycle",
    trendType: "down",
    color: "yellow",
  },
  {
    id: "emp-goals",
    title: "Goal Progress",
    value: "68%",
    trend: "+9% this quarter",
    trendType: "up",
    color: "purple",
  },
];

export const employeePerformanceTrend = [
  { month: "Jan", score: 58 },
  { month: "Feb", score: 62 },
  { month: "Mar", score: 60 },
  { month: "Apr", score: 66 },
  { month: "May", score: 63 },
  { month: "Jun", score: 69 },
  { month: "Jul", score: 67 },
  { month: "Aug", score: 74 },
];

export const kpiSnapshotItems = [
  {
    id: "kpi-1",
    title: "Customer Satisfactic",
    percentage: 88,
    status: "On Track",
    statusType: "success",
    dueDate: "Due 30 Jun",
  },
  {
    id: "kpi-2",
    title: "Code Review Completio",
    percentage: 60,
    status: "At Risk",
    statusType: "warning",
    dueDate: "Due 15 Jul",
  },
  {
    id: "kpi-3",
    title: "Documentation Covera",
    percentage: 96,
    status: "On Track",
    statusType: "success",
    dueDate: "Due 01 Aug",
  },
];

// --- 4. KPI MANAGEMENT LIST PAGE DATA ---
export const initialKpis = [
  {
    id: "kpi-list-1",
    name: "Campaign ROI",
    description: "Analytics performance for marketing campaigns.",
    category: "Analytics",
    department: "Marketing",
    assignedTo: ["DC"],
    target: "100%",
    achievement: 100,
    weightage: 20,
    dueDate: "30 Jun 2024",
    status: "Completed",
  },
  {
    id: "kpi-list-2",
    name: "Code Review Completion Rate",
    description: "Engineering team review velocity metrics.",
    category: "Engineering",
    department: "Engineering",
    assignedTo: ["AJ", "JM"],
    target: "80%",
    achievement: 80,
    weightage: 20,
    dueDate: "15 Jul 2024",
    status: "Active",
  },
  {
    id: "kpi-list-3",
    name: "Customer Satisfaction Score",
    description: "Service satisfaction metrics.",
    category: "Service",
    department: "Support",
    assignedTo: ["PP", "SK"],
    target: "90%",
    achievement: 88,
    weightage: 25,
    dueDate: "30 Jun 2024",
    status: "Active",
  },
  {
    id: "kpi-list-4",
    name: "Documentation Coverage",
    description: "System files reference documentation.",
    category: "Engineering",
    department: "Engineering",
    assignedTo: ["AJ"],
    target: "100%",
    achievement: 95,
    weightage: 10,
    dueDate: "01 Aug 2024",
    status: "Active",
  },
  {
    id: "kpi-list-5",
    name: "Sales Revenue Target",
    description: "Monthly outbound sales target.",
    category: "Revenue",
    department: "Sales",
    assignedTo: ["MT"],
    target: "100%",
    achievement: 72,
    weightage: 15,
    dueDate: "30 Jun 2024",
    status: "Active",
  },
  {
    id: "kpi-list-6",
    name: "Onboarding Completion",
    description: "New hire employee setup tracking.",
    category: "Operations",
    department: "HR",
    assignedTo: ["SJ"],
    target: "100%",
    achievement: 90,
    weightage: 5,
    dueDate: "15 Aug 2024",
    status: "Active",
  },
  {
    id: "kpi-list-7",
    name: "Lead Response Time",
    description: "Average customer touchpoint speed.",
    category: "Response",
    department: "Marketing",
    assignedTo: ["DC"],
    target: "95%",
    achievement: 92,
    weightage: 10,
    dueDate: "31 Jul 2024",
    status: "Active",
  },
  {
    id: "kpi-list-8",
    name: "App Load Time Optimization",
    description: "Core assets delivery loading times.",
    category: "Performance",
    department: "Engineering",
    assignedTo: ["JM"],
    target: "98%",
    achievement: 97,
    weightage: 15,
    dueDate: "30 Jun 2024",
    status: "Active",
  }
];

