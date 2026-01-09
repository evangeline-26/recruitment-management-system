"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockJobs, mockCandidates, mockInterviews } from "@/lib/mock-data"
import { Briefcase, Users, Calendar, CheckCircle, TrendingUp, Clock } from "lucide-react"

// Admin/HR Dashboard with overview statistics
export default function AdminDashboard() {
  const activeJobs = mockJobs.filter((j) => j.status === "active").length
  const totalCandidates = mockCandidates.length
  const scheduledInterviews = mockInterviews.filter((i) => i.status === "scheduled").length
  const selectedCandidates = mockCandidates.filter((c) => c.status === "selected").length

  const stats = [
    { title: "Active Jobs", value: activeJobs, icon: Briefcase, color: "text-primary", bgColor: "bg-primary/10" },
    { title: "Total Candidates", value: totalCandidates, icon: Users, color: "text-accent", bgColor: "bg-accent/10" },
    {
      title: "Scheduled Interviews",
      value: scheduledInterviews,
      icon: Calendar,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Hired This Month",
      value: selectedCandidates,
      icon: CheckCircle,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ]

  // Recent activities
  const recentActivities = [
    {
      action: "New application received",
      candidate: "Emily Watson",
      job: "Senior Frontend Developer",
      time: "2 hours ago",
    },
    { action: "Interview completed", candidate: "Sophia Chen", job: "UX Designer", time: "4 hours ago" },
    { action: "Candidate selected", candidate: "James Miller", job: "Product Manager", time: "1 day ago" },
    { action: "New job posted", candidate: null, job: "DevOps Engineer", time: "2 days ago" },
  ]

  return (
    <DashboardLayout title="Dashboard" allowedRoles={["admin"]}>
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
        {/* Recent Activity */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Clock className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-4 p-3 rounded-lg bg-secondary/50">
                  <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                  <div className="flex-1">
                    <p className="text-sm text-card-foreground">{activity.action}</p>
                    {activity.candidate && <p className="text-xs text-muted-foreground mt-0.5">{activity.candidate}</p>}
                    <p className="text-xs text-primary mt-0.5">{activity.job}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Hiring Funnel */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <TrendingUp className="h-5 w-5 text-primary" />
              Hiring Funnel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  stage: "New Applications",
                  count: mockCandidates.filter((c) => c.status === "new").length,
                  percent: 100,
                },
                {
                  stage: "Screening",
                  count: mockCandidates.filter((c) => c.status === "screening").length,
                  percent: 60,
                },
                {
                  stage: "Interview",
                  count: mockCandidates.filter((c) => c.status === "interview").length,
                  percent: 40,
                },
                { stage: "Selected", count: mockCandidates.filter((c) => c.status === "selected").length, percent: 20 },
              ].map((stage) => (
                <div key={stage.stage} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-card-foreground">{stage.stage}</span>
                    <span className="text-muted-foreground">{stage.count}</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${stage.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
