"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { mockInterviews } from "@/lib/mock-data"
import { Calendar, Clock, User, Video, Bot } from "lucide-react"

export default function AdminInterviewsPage() {
  const scheduledInterviews = mockInterviews.filter((i) => i.status === "scheduled")
  const completedInterviews = mockInterviews.filter((i) => i.status === "completed")

  return (
    <DashboardLayout title="Interviews" allowedRoles={["admin"]}>
      <div className="space-y-8">
        {/* Scheduled Interviews */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Scheduled Interviews</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {scheduledInterviews.map((interview) => (
              <Card key={interview.id} className="bg-card border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {interview.type === "live" ? (
                        <Video className="h-5 w-5 text-primary" />
                      ) : (
                        <Bot className="h-5 w-5 text-accent" />
                      )}
                      <CardTitle className="text-base text-card-foreground">
                        {interview.type === "live" ? "Live Interview" : "Automated Interview"}
                      </CardTitle>
                    </div>
                    <StatusBadge status={interview.status} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-card-foreground">{interview.candidateName}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{interview.jobTitle}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {interview.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {interview.time}
                    </div>
                  </div>
                  {interview.managerName && (
                    <p className="text-xs text-muted-foreground">Interviewer: {interview.managerName}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Completed Interviews */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Completed Interviews</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {completedInterviews.map((interview) => (
              <Card key={interview.id} className="bg-card border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-base text-card-foreground">{interview.candidateName}</CardTitle>
                    <StatusBadge status={interview.status} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{interview.jobTitle}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {interview.date}
                    </div>
                  </div>
                  {interview.score && (
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <p className="text-sm text-muted-foreground mb-1">Score</p>
                      <p className="text-2xl font-bold text-primary">{interview.score}/100</p>
                    </div>
                  )}
                  {interview.feedback && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{interview.feedback}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
