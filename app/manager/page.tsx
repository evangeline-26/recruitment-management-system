"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { mockInterviews, mockAvailability } from "@/lib/mock-data"
import { Calendar, Clock, Video, CheckCircle, Users, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

// Interview Manager Dashboard
export default function ManagerDashboard() {
  // Filter interviews assigned to this manager (id: "2")
  const myInterviews = mockInterviews.filter((i) => i.managerId === "2")
  const scheduledCount = myInterviews.filter((i) => i.status === "scheduled").length
  const completedCount = myInterviews.filter((i) => i.status === "completed").length
  const availableSlots = mockAvailability.reduce((acc, a) => acc + a.slots.length, 0)

  const stats = [
    {
      title: "Scheduled Interviews",
      value: scheduledCount,
      icon: Calendar,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Completed This Week",
      value: completedCount,
      icon: CheckCircle,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      title: "Available Slots",
      value: availableSlots,
      icon: Clock,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Candidates Interviewed",
      value: myInterviews.length,
      icon: Users,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
  ]

  // Get upcoming interviews
  const upcomingInterviews = myInterviews.filter((i) => i.status === "scheduled").slice(0, 3)

  return (
    <DashboardLayout title="Dashboard" allowedRoles={["manager"]}>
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
        {/* Upcoming Interviews */}
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Video className="h-5 w-5 text-primary" />
              Upcoming Interviews
            </CardTitle>
            <Link href="/manager/interviews">
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingInterviews.length > 0 ? (
                upcomingInterviews.map((interview) => (
                  <div key={interview.id} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                    <div>
                      <p className="font-medium text-card-foreground">{interview.candidateName}</p>
                      <p className="text-sm text-muted-foreground">{interview.jobTitle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-card-foreground">{interview.date}</p>
                      <p className="text-sm text-muted-foreground">{interview.time}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-muted-foreground py-4">No upcoming interviews</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Performance */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <TrendingUp className="h-5 w-5 text-primary" />
              Interview Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myInterviews
                .filter((i) => i.score)
                .slice(0, 3)
                .map((interview) => (
                  <div key={interview.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-medium text-card-foreground">{interview.candidateName}</p>
                        <p className="text-xs text-muted-foreground">{interview.jobTitle}</p>
                      </div>
                      <StatusBadge status={interview.status} />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            interview.score! >= 80
                              ? "bg-accent"
                              : interview.score! >= 60
                                ? "bg-chart-3"
                                : "bg-destructive"
                          }`}
                          style={{ width: `${interview.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-card-foreground w-12 text-right">
                        {interview.score}%
                      </span>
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
