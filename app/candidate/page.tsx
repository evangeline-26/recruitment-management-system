"use client"

import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { useAuth } from "@/lib/auth-context"
import { mockJobs, mockCandidates, mockInterviews } from "@/lib/mock-data"
import { Briefcase, FileText, Calendar, CheckCircle, Clock, ArrowRight } from "lucide-react"

// Candidate Dashboard
export default function CandidateDashboard() {
  const { user } = useAuth()

  // Get candidate data (using mock candidate for demo)
  const candidateData = mockCandidates.find((c) => c.email === "candidate@example.com") || mockCandidates[0]

  const documentsUploaded = Object.values(candidateData?.documents || {}).filter(Boolean).length
  const totalDocuments = 4

  const stats = [
    {
      title: "Active Jobs",
      value: mockJobs.filter((j) => j.status === "active").length,
      icon: Briefcase,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "My Applications",
      value: 2,
      icon: CheckCircle,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Documents",
      value: `${documentsUploaded}/${totalDocuments}`,
      icon: FileText,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Interviews",
      value: mockInterviews.filter((i) => i.candidateId === candidateData?.id && i.status === "scheduled").length,
      icon: Calendar,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ]

  // Get recent job postings
  const recentJobs = mockJobs.filter((j) => j.status === "active").slice(0, 3)

  return (
    <DashboardLayout title="Dashboard" allowedRoles={["candidate"]}>
      {/* Welcome Message */}
      <Card className="bg-card border-border mb-6">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-card-foreground">Welcome back, {user?.name}!</h2>
          <p className="text-muted-foreground mt-1">Track your job applications and upcoming interviews</p>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-3xl font-bold text-card-foreground mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Application Status */}
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Clock className="h-5 w-5 text-primary" />
              Application Status
            </CardTitle>
            <Link href="/candidate/applications">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {candidateData && (
                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                  <div>
                    <p className="font-medium text-card-foreground">{candidateData.appliedJob}</p>
                    <p className="text-sm text-muted-foreground mt-1">Applied on Jan 2, 2025</p>
                  </div>
                  <StatusBadge status={candidateData.status} />
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Interviews */}
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Calendar className="h-5 w-5 text-primary" />
              Upcoming Interviews
            </CardTitle>
            <Link href="/candidate/interviews">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {candidateData?.interviewDate ? (
              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-card-foreground">{candidateData.appliedJob}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {candidateData.interviewDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {candidateData.interviewTime}
                      </span>
                    </div>
                  </div>
                  <Link href="/candidate/interview/automated">
                    <Button size="sm">Join</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-4">No upcoming interviews</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Job Openings */}
      <Card className="bg-card border-border mt-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Briefcase className="h-5 w-5 text-primary" />
            Recent Job Openings
          </CardTitle>
          <Link href="/candidate/jobs">
            <Button variant="ghost" size="sm">
              Browse All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {recentJobs.map((job) => (
              <div key={job.id} className="p-4 rounded-lg bg-secondary/50">
                <h3 className="font-medium text-card-foreground">{job.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{job.department}</p>
                <p className="text-sm text-primary mt-2">{job.salary}</p>
                <Link href="/candidate/jobs">
                  <Button variant="link" className="px-0 mt-2 h-auto text-sm">
                    View Details
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}