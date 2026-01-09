"use client"

import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { mockInterviews } from "@/lib/mock-data"
import { Calendar, Clock, Video, Bot, Play, MessageSquare } from "lucide-react"

export default function CandidateInterviewsPage() {
  // Filter interviews for this candidate
  const myInterviews = mockInterviews.filter((i) => i.candidateId === "1" || i.candidateId === "3")

  const scheduledInterviews = myInterviews.filter((i) => i.status === "scheduled")
  const completedInterviews = myInterviews.filter((i) => i.status === "completed")

  return (
    <DashboardLayout title="My Interviews" allowedRoles={["candidate"]}>
      <div className="space-y-8">
        {/* Scheduled Interviews */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Interviews</h2>
          {scheduledInterviews.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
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
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{interview.jobTitle}</p>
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
                      <p className="text-sm text-muted-foreground">Interviewer: {interview.managerName}</p>
                    )}
                    <Link
                      href={interview.type === "live" ? "/candidate/interview/live" : "/candidate/interview/automated"}
                    >
                      <Button className="w-full">
                        <Play className="mr-2 h-4 w-4" />
                        {interview.type === "live" ? "Join Interview" : "Start Interview"}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">No upcoming interviews scheduled</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Completed Interviews */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Past Interviews</h2>
          {completedInterviews.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {completedInterviews.map((interview) => (
                <Card key={interview.id} className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-base text-card-foreground">{interview.jobTitle}</CardTitle>
                      <StatusBadge status={interview.status} />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {interview.date}
                    </div>
                    {interview.feedback && (
                      <div className="p-3 rounded-lg bg-secondary/50">
                        <div className="flex items-start gap-2">
                          <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-sm text-card-foreground">{interview.feedback}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">No past interviews</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
