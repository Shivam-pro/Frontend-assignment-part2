// assets.js: all sample data for the Hub app, one named export per dataset.
// Usage: import { clients, tasks } from "./assets.js";

// App settings. "today" is fixed so overdue days never drift.
export const meta = {
  today: "2026-12-19",
  now: "09:50",
  workspace: "Acme Digital",
  currency: "INR",
  attentionRules: {
    overdue: "Task is open and its dueDate is before today.",
    waiting_client: "Open task with owner 'client' (no dueDate, or due within 3 days), or an invoice that is unpaid and past its dueDate.",
    waiting_us: "Open task with owner 'us' (no dueDate, or due within 3 days), or a candidate awaiting our reply for 3+ days.",
    stalled: "Open deal (not won) with no activity for 14+ days.",
    priority: "overdue > stalled > waiting_client > waiting_us. Each item is counted once, under one status."
  }
};

// Roles and the apps each role can see (drives the sidebar).
export const roles = [
  {
    id: "manager",
    label: "Manager",
    apps: ["projects", "clients", "finance", "hiring", "sales"]
  },
  {
    id: "editor",
    label: "Editor",
    apps: ["projects", "clients"]
  },
  {
    id: "finance",
    label: "Finance",
    apps: ["finance", "clients"]
  },
  {
    id: "recruiter",
    label: "Recruiter",
    apps: ["hiring"]
  },
  {
    id: "sales",
    label: "Sales",
    apps: ["sales", "clients"]
  }
];

// Demo users, one per role.
export const users = [
  {
    id: "u1",
    name: "Shivam Prakash",
    role: "manager",
    initials: "SP"
  },
  {
    id: "u2",
    name: "Rahul Verma",
    role: "editor",
    initials: "RV"
  },
  {
    id: "u3",
    name: "Neha Kapoor",
    role: "finance",
    initials: "NK"
  },
  {
    id: "u4",
    name: "Aman Gupta",
    role: "recruiter",
    initials: "AG"
  },
  {
    id: "u5",
    name: "Sana Iyer",
    role: "sales",
    initials: "SI"
  }
];

// Clients. Most other records link to one through clientId.
export const clients = [
  {
    id: "glowfit",
    name: "GlowFit",
    status: "active",
    plan: "Retainer",
    contact: "Meera Shah",
    contactRole: "Head of Product",
    email: "meera@glowfit.example"
  },
  {
    id: "retailhub",
    name: "RetailHub",
    status: "active",
    plan: "Project",
    contact: "Karan Mehta",
    contactRole: "CTO",
    email: "karan@retailhub.example"
  },
  {
    id: "quickcart",
    name: "QuickCart",
    status: "active",
    plan: "Project",
    contact: "Divya Rao",
    contactRole: "Founder",
    email: "divya@quickcart.example"
  },
  {
    id: "fittrack",
    name: "FitTrack",
    status: "active",
    plan: "Prospect",
    contact: "Arjun Nair",
    contactRole: "Marketing Lead",
    email: "arjun@fittrack.example"
  },
  {
    id: "urbanleaf",
    name: "UrbanLeaf",
    status: "active",
    plan: "Project",
    contact: "Pooja Singh",
    contactRole: "Operations",
    email: "pooja@urbanleaf.example"
  }
];

// Projects (Projects app).
export const projects = [
  {
    id: "p1",
    name: "Website Redesign",
    clientId: "glowfit",
    status: "on_track",
    progress: 80,
    dueDate: "2026-12-26"
  },
  {
    id: "p2",
    name: "Admin Portal",
    clientId: "retailhub",
    status: "on_track",
    progress: 52,
    dueDate: "2026-12-30"
  },
  {
    id: "p3",
    name: "Mobile App (v1)",
    clientId: "quickcart",
    status: "overdue",
    progress: 34,
    dueDate: "2026-12-15"
  },
  {
    id: "p4",
    name: "Brand Refresh",
    clientId: "fittrack",
    status: "planning",
    progress: 5,
    dueDate: "2027-01-10"
  },
  {
    id: "p5",
    name: "Loyalty Landing Page",
    clientId: "urbanleaf",
    status: "on_track",
    progress: 70,
    dueDate: "2026-12-23"
  },
  {
    id: "p6",
    name: "Checkout Revamp",
    clientId: "glowfit",
    status: "on_track",
    progress: 45,
    dueDate: "2027-01-15"
  }
];

// Tasks. owner is "us" or "client": who has to do the next step.
export const tasks = [
  {
    id: "t1",
    title: "Mobile App (v1) milestone",
    area: "projects",
    projectId: "p3",
    clientId: "quickcart",
    owner: "us",
    status: "open",
    requestedOn: "2026-12-01",
    dueDate: "2026-12-14",
    assignee: "u2"
  },
  {
    id: "t2",
    title: "Fix checkout bug",
    area: "projects",
    projectId: "p6",
    clientId: "glowfit",
    owner: "us",
    status: "open",
    requestedOn: "2026-12-10",
    dueDate: "2026-12-16",
    assignee: "u2"
  },
  {
    id: "t3",
    title: "Logo files for Admin Portal",
    area: "projects",
    projectId: "p2",
    clientId: "retailhub",
    owner: "client",
    status: "open",
    requestedOn: "2026-12-13",
    dueDate: "2026-12-20",
    assignee: null
  },
  {
    id: "t4",
    title: "Homepage copy approval",
    area: "projects",
    projectId: "p1",
    clientId: "glowfit",
    owner: "client",
    status: "open",
    requestedOn: "2026-12-17",
    dueDate: "2026-12-22",
    assignee: null
  },
  {
    id: "t5",
    title: "Revised quote for Admin Portal phase 2",
    area: "clients",
    projectId: "p2",
    clientId: "retailhub",
    owner: "us",
    status: "open",
    requestedOn: "2026-12-14",
    dueDate: null,
    assignee: "u1"
  },
  {
    id: "t6",
    title: "Send December invoices",
    area: "finance",
    projectId: null,
    clientId: null,
    owner: "us",
    status: "open",
    requestedOn: "2026-12-12",
    dueDate: "2026-12-19",
    assignee: "u3"
  },
  {
    id: "t7",
    title: "Scope the new pricing flow",
    area: "projects",
    projectId: "p1",
    clientId: "glowfit",
    owner: "us",
    status: "open",
    requestedOn: "2026-12-18",
    dueDate: "2026-12-22",
    assignee: "u2"
  },
  {
    id: "t8",
    title: "Sign retainer renewal",
    area: "clients",
    projectId: null,
    clientId: "glowfit",
    owner: "us",
    status: "open",
    requestedOn: "2026-12-15",
    dueDate: "2026-12-28",
    assignee: "u1"
  },
  {
    id: "t9",
    title: "Send brand icon set",
    area: "projects",
    projectId: "p1",
    clientId: "glowfit",
    owner: "client",
    status: "open",
    requestedOn: "2026-12-17",
    dueDate: "2026-12-24",
    assignee: null
  },
  {
    id: "t10",
    title: "Landing page QA",
    area: "projects",
    projectId: "p5",
    clientId: "urbanleaf",
    owner: "us",
    status: "open",
    requestedOn: "2026-12-10",
    dueDate: "2026-12-17",
    assignee: "u2"
  },
  {
    id: "t11",
    title: "Send updated timeline for v1",
    area: "projects",
    projectId: "p3",
    clientId: "quickcart",
    owner: "us",
    status: "open",
    requestedOn: "2026-12-18",
    dueDate: "2026-12-24",
    assignee: "u2"
  },
  {
    id: "t12",
    title: "Homepage design approved",
    area: "projects",
    projectId: "p1",
    clientId: "glowfit",
    owner: "client",
    status: "done",
    requestedOn: "2026-12-12",
    dueDate: "2026-12-17",
    assignee: null
  }
];

// Invoices (Finance app). Amounts are in INR.
export const invoices = [
  {
    id: "inv-1040",
    number: "#1040",
    clientId: "fittrack",
    amount: 80000,
    issuedOn: "2026-11-10",
    dueDate: "2026-11-25",
    status: "paid"
  },
  {
    id: "inv-1041",
    number: "#1041",
    clientId: "retailhub",
    amount: 250000,
    issuedOn: "2026-11-18",
    dueDate: "2026-12-03",
    status: "paid"
  },
  {
    id: "inv-1042",
    number: "#1042",
    clientId: "glowfit",
    amount: 120000,
    issuedOn: "2026-11-20",
    dueDate: "2026-12-05",
    status: "unpaid"
  },
  {
    id: "inv-1043",
    number: "#1043",
    clientId: "glowfit",
    amount: 150000,
    issuedOn: "2026-12-01",
    dueDate: "2026-12-16",
    status: "paid"
  },
  {
    id: "inv-1044",
    number: "#1044",
    clientId: "quickcart",
    amount: 180000,
    issuedOn: "2026-12-15",
    dueDate: "2026-12-30",
    status: "unpaid"
  },
  {
    id: "inv-1045",
    number: "#1045",
    clientId: "urbanleaf",
    amount: 90000,
    issuedOn: "2026-12-02",
    dueDate: "2026-12-17",
    status: "paid"
  }
];

// Deals (Sales app).
export const deals = [
  {
    id: "d1",
    name: "FitTrack proposal",
    clientId: "fittrack",
    value: 1200000,
    stage: "proposal",
    lastActivity: "2026-11-28",
    owner: "u5"
  },
  {
    id: "d2",
    name: "UrbanLeaf loyalty app",
    clientId: "urbanleaf",
    value: 800000,
    stage: "qualified",
    lastActivity: "2026-12-03",
    owner: "u5"
  },
  {
    id: "d3",
    name: "GlowFit retainer renewal",
    clientId: "glowfit",
    value: 2400000,
    stage: "negotiation",
    lastActivity: "2026-12-17",
    owner: "u5"
  },
  {
    id: "d4",
    name: "RetailHub phase 2",
    clientId: "retailhub",
    value: 1500000,
    stage: "proposal",
    lastActivity: "2026-12-10",
    owner: "u5"
  },
  {
    id: "d5",
    name: "QuickCart v2 scoping",
    clientId: "quickcart",
    value: 600000,
    stage: "lead",
    lastActivity: "2026-12-14",
    owner: "u5"
  },
  {
    id: "d6",
    name: "FitTrack brand refresh",
    clientId: "fittrack",
    value: 450000,
    stage: "won",
    lastActivity: "2026-12-01",
    owner: "u5"
  }
];

// Job openings (Hiring app). clientId is null for internal roles.
export const roleOpenings = [
  {
    id: "r1",
    title: "Frontend Developer",
    clientId: "glowfit",
    status: "open",
    stage: "interviewing"
  },
  {
    id: "r2",
    title: "Backend Developer",
    clientId: null,
    status: "open",
    stage: "shortlisting"
  },
  {
    id: "r3",
    title: "UI/UX Designer",
    clientId: "retailhub",
    status: "open",
    stage: "offer"
  }
];

// Candidates (Hiring app). awaiting is "us" or "client".
export const candidates = [
  {
    id: "c1",
    name: "Ishaan Malhotra",
    roleId: "r1",
    stage: "interview",
    awaiting: "us",
    lastContact: "2026-12-16"
  },
  {
    id: "c2",
    name: "Tara Bose",
    roleId: "r1",
    stage: "screening",
    awaiting: "us",
    lastContact: "2026-12-18"
  },
  {
    id: "c3",
    name: "Vikram Desai",
    roleId: "r1",
    stage: "interview",
    awaiting: "client",
    lastContact: "2026-12-17"
  },
  {
    id: "c4",
    name: "Anika Joshi",
    roleId: "r2",
    stage: "shortlist",
    awaiting: "us",
    lastContact: "2026-12-18"
  },
  {
    id: "c5",
    name: "Rohit Pillai",
    roleId: "r3",
    stage: "offer",
    awaiting: "client",
    lastContact: "2026-12-15"
  }
];

// Client messages. fromClient is true when the client wrote it.
export const messages = [
  {
    id: "m1",
    clientId: "glowfit",
    from: "Meera Shah",
    fromClient: true,
    channel: "Email",
    sentAt: "2026-12-18T16:12:00",
    text: "Can we also include the new pricing flow in this release?"
  },
  {
    id: "m2",
    clientId: "glowfit",
    from: "Rahul Verma",
    fromClient: false,
    channel: "Email",
    sentAt: "2026-12-17T11:40:00",
    text: "Homepage design is ready for your final review."
  },
  {
    id: "m3",
    clientId: "glowfit",
    from: "Meera Shah",
    fromClient: true,
    channel: "Email",
    sentAt: "2026-12-17T10:24:00",
    text: "Approved the homepage design. Looks great."
  },
  {
    id: "m4",
    clientId: "retailhub",
    from: "Karan Mehta",
    fromClient: true,
    channel: "Email",
    sentAt: "2026-12-18T14:05:00",
    text: "Shared new requirements for the admin portal. Please review and share a revised quote."
  },
  {
    id: "m5",
    clientId: "quickcart",
    from: "Divya Rao",
    fromClient: true,
    channel: "WhatsApp",
    sentAt: "2026-12-18T18:30:00",
    text: "Can you send an updated timeline for v1?"
  },
  {
    id: "m6",
    clientId: "fittrack",
    from: "Arjun Nair",
    fromClient: true,
    channel: "Email",
    sentAt: "2026-12-02T12:00:00",
    text: "We are reviewing the proposal internally and will get back to you."
  },
  {
    id: "m7",
    clientId: "urbanleaf",
    from: "Pooja Singh",
    fromClient: true,
    channel: "Email",
    sentAt: "2026-12-08T09:15:00",
    text: "Thanks for the demo. Sharing it with our team this week."
  }
];

// Scheduled calls with clients.
export const calls = [
  {
    id: "call1",
    clientId: "glowfit",
    title: "Call with GlowFit",
    startsAt: "2026-12-19T10:00:00",
    link: "https://meet.example.com/glowfit"
  },
  {
    id: "call2",
    clientId: "retailhub",
    title: "Call with RetailHub",
    startsAt: "2026-12-22T15:00:00",
    link: "https://meet.example.com/retailhub"
  }
];

// Everything together, if you prefer one import.
const data = { meta, roles, users, clients, projects, tasks, invoices, deals, roleOpenings, candidates, messages, calls };
export default data;