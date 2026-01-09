"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockCandidates, mockInterviews } from "@/lib/mock-data"
import { Star, MessageSquare, TrendingUp } from "lucide-react"

export default function ManagerFeedbackPage() {
  // Get interviews with feedback by this manager
  const myFeedback = mockInterviews
    .filter((i) => i.managerId === "2" && i.feedback)
    .map((interview) => {
      const candidate = mockCandidates.find((c) => c.id === interview.candidateId)
      return {
        ...interview,
        candidateAvatar: candidate?.avatar,
      }
    })

  // Calculate average score
  const avgScore =
    myFeedback.length > 0 ? Math.round(myFeedback.reduce((acc, f) => acc + (f.score || 0), 0) / myFeedback.length) : 0

  return (
    <DashboardLayout title="My Feedback" allowedRoles={["manager"]}>
      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Reviews</p>
                <p className="text-3xl font-bold text-card-foreground mt-1">{myFeedback.length}</p>
              </div>
              <div className="p-3 rounded-lg bg-primary/10">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Average Score</p>
                <p className="text-3xl font-bold text-card-foreground mt-1">{avgScore}%</p>
              </div>
              <div className="p-3 rounded-lg bg-accent/10">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Performers</p>
                <p className="text-3xl font-bold text-card-foreground mt-1">
                  {myFeedback.filter((f) => (f.score || 0) >= 80).length}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-chart-3/10">
                <Star className="h-6 w-6 text-chart-3" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Feedback List */}
      <div className="grid gap-4 md:grid-cols-2">
        {myFeedback.map((item) => (
          <Card key={item.id} className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={item.candidateAvatar || "/placeholder.svg"} alt={item.candidateName} />
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {item.candidateName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-base text-card-foreground">{item.candidateName}</CardTitle>
                  <p className="text-sm text-muted-foreground">{item.jobTitle}</p>
                </div>
                {item.score && (
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-chart-3 fill-chart-3" />
                    <span className="text-lg font-semibold text-card-foreground">{item.score}</span>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg bg-secondary/50">
                <p className="text-sm text-card-foreground">{item.feedback}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-3">Interview Date: {item.date}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
