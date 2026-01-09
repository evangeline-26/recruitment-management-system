// Mock data for the recruitment management system

// Job posting type
export interface Job {
  id: string
  title: string
  department: string
  location: string
  type: "Full-time" | "Part-time" | "Contract" | "Remote"
  salary: string
  description: string
  requirements: string[]
  status: "active" | "closed" | "draft"
  applicants: number
  createdAt: string
}

// Candidate type
export interface Candidate {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  appliedJob: string
  appliedJobId: string
  status: "new" | "screening" | "interview" | "selected" | "rejected"
  documents: {
    resume: boolean
    bankStatement: boolean
    payslips: boolean
    relievingOrder: boolean
  }
  interviewDate?: string
  interviewTime?: string
  feedback?: string
  score?: number
}

// Interview type
export interface Interview {
  id: string
  candidateId: string
  candidateName: string
  candidateEmail: string
  jobTitle: string
  date: string
  time: string
  type: "automated" | "live"
  status: "scheduled" | "completed" | "cancelled"
  managerId?: string
  managerName?: string
  feedback?: string
  score?: number
}

// Manager availability type
export interface Availability {
  id: string
  managerId: string
  date: string
  slots: string[]
}

// Mock jobs data
export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "₹150,000 - ₹180,000",
    description: "We are looking for an experienced frontend developer to join our growing team.",
    requirements: ["5+ years React experience", "TypeScript proficiency", "CSS/Tailwind expertise"],
    status: "active",
    applicants: 24,
    createdAt: "2025-01-02",
  },
  {
    id: "2",
    title: "Product Manager",
    department: "Product",
    location: "New York, NY",
    type: "Full-time",
    salary: "₹130,000 - ₹160,000",
    description: "Lead product strategy and roadmap for our core platform.",
    requirements: ["3+ years PM experience", "Technical background", "Agile methodology"],
    status: "active",
    applicants: 18,
    createdAt: "2025-01-03",
  },
  {
    id: "3",
    title: "UX Designer",
    department: "Design",
    location: "Remote",
    type: "Remote",
    salary: "₹100,000 - ₹130,000",
    description: "Create beautiful and intuitive user experiences for our products.",
    requirements: ["Figma expertise", "User research skills", "Design system experience"],
    status: "active",
    applicants: 31,
    createdAt: "2025-01-04",
  },
  {
    id: "4",
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Austin, TX",
    type: "Full-time",
    salary: "₹140,000 - ₹170,000",
    description: "Build and maintain our cloud infrastructure and CI/CD pipelines.",
    requirements: ["AWS/GCP experience", "Kubernetes", "Terraform"],
    status: "active",
    applicants: 12,
    createdAt: "2025-01-05",
  },
  {
    id: "5",
    title: "Data Analyst",
    department: "Analytics",
    location: "Chicago, IL",
    type: "Contract",
    salary: "₹80,000 - ₹100,000",
    description: "Analyze data to drive business decisions and insights.",
    requirements: ["SQL proficiency", "Python/R", "Tableau/PowerBI"],
    status: "closed",
    applicants: 45,
    createdAt: "2024-12-15",
  },
]

// Mock candidates data
export const mockCandidates: Candidate[] = [
  {
    id: "1",
    name: "Emily Watson",
    email: "emily@email.com",
    phone: "+1 555-0101",
    avatar: "/professional-woman-smiling.png",
    appliedJob: "Senior Frontend Developer",
    appliedJobId: "1",
    status: "interview",
    documents: { resume: true, bankStatement: true, payslips: true, relievingOrder: false },
    interviewDate: "2025-01-10",
    interviewTime: "10:00 AM",
    score: 85,
  },
  {
    id: "2",
    name: "James Miller",
    email: "james@email.com",
    phone: "+1 555-0102",
    avatar: "/professional-man-suit.png",
    appliedJob: "Product Manager",
    appliedJobId: "2",
    status: "screening",
    documents: { resume: true, bankStatement: false, payslips: false, relievingOrder: false },
  },
  {
    id: "3",
    name: "Sophia Chen",
    email: "sophia@email.com",
    phone: "+1 555-0103",
    avatar: "/asian-woman-professional.png",
    appliedJob: "UX Designer",
    appliedJobId: "3",
    status: "selected",
    documents: { resume: true, bankStatement: true, payslips: true, relievingOrder: true },
    interviewDate: "2025-01-08",
    interviewTime: "2:00 PM",
    feedback: "Excellent portfolio and communication skills. Strong cultural fit.",
    score: 92,
  },
  {
    id: "4",
    name: "Michael Brown",
    email: "michael@email.com",
    phone: "+1 555-0104",
    avatar: "/man-glasses-professional.jpg",
    appliedJob: "DevOps Engineer",
    appliedJobId: "4",
    status: "new",
    documents: { resume: true, bankStatement: false, payslips: false, relievingOrder: false },
  },
  {
    id: "5",
    name: "Lisa Anderson",
    email: "lisa@email.com",
    phone: "+1 555-0105",
    avatar: "/professional-blonde-woman.png",
    appliedJob: "Senior Frontend Developer",
    appliedJobId: "1",
    status: "rejected",
    documents: { resume: true, bankStatement: true, payslips: false, relievingOrder: false },
    feedback: "Technical skills need improvement. Consider for junior roles.",
    score: 58,
  },
]

// Mock interviews data
export const mockInterviews: Interview[] = [
  {
    id: "1",
    candidateId: "1",
    candidateName: "Emily Watson",
    candidateEmail: "emily@email.com",
    jobTitle: "Senior Frontend Developer",
    date: "2025-01-10",
    time: "10:00 AM",
    type: "live",
    status: "scheduled",
    managerId: "2",
    managerName: "Mike Chen",
  },
  {
    id: "2",
    candidateId: "3",
    candidateName: "Sophia Chen",
    candidateEmail: "sophia@email.com",
    jobTitle: "UX Designer",
    date: "2025-01-08",
    time: "2:00 PM",
    type: "live",
    status: "completed",
    managerId: "2",
    managerName: "Mike Chen",
    feedback: "Excellent portfolio and communication skills. Strong cultural fit.",
    score: 92,
  },
  {
    id: "3",
    candidateId: "4",
    candidateName: "Michael Brown",
    candidateEmail: "michael@email.com",
    jobTitle: "DevOps Engineer",
    date: "2025-01-12",
    time: "11:00 AM",
    type: "automated",
    status: "scheduled",
  },
]

// Mock manager availability
export const mockAvailability: Availability[] = [
  {
    id: "1",
    managerId: "2",
    date: "2025-01-10",
    slots: ["9:00 AM", "10:00 AM", "2:00 PM", "3:00 PM"],
  },
  {
    id: "2",
    managerId: "2",
    date: "2025-01-11",
    slots: ["10:00 AM", "11:00 AM", "1:00 PM", "4:00 PM"],
  },
  {
    id: "3",
    managerId: "2",
    date: "2025-01-12",
    slots: ["9:00 AM", "11:00 AM", "2:00 PM"],
  },
]

// Interview questions for automated interviews
export const interviewQuestions = [
  {
    id: 1,
    question: "Tell me about yourself and your professional background.",
    timeLimit: 120,
    category: "Introduction",
  },
  {
    id: 2,
    question: "What interests you about this position and our company?",
    timeLimit: 90,
    category: "Motivation",
  },
  {
    id: 3,
    question: "Describe a challenging project you worked on and how you overcame obstacles.",
    timeLimit: 120,
    category: "Experience",
  },
  {
    id: 4,
    question: "How do you handle tight deadlines and pressure?",
    timeLimit: 90,
    category: "Soft Skills",
  },
  {
    id: 5,
    question: "Where do you see yourself in 5 years?",
    timeLimit: 90,
    category: "Career Goals",
  },
]
