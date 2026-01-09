"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { StatusBadge } from "@/components/ui/status-badge"
import { mockCandidates, mockInterviews } from "@/lib/mock-data"
import { Star, MessageSquare } from "lucide-react"

export default function AdminFeedbackPage() {
  // Get candidates and interviews with feedback
  const feedbackData = mockInterviews
    .filter((i) => i.feedback)
    .map((interview) => {
      const candidate = mockCandidates.find((c) => c.id === interview.candidateId)
      return {
        ...interview,
        candidateAvatar: candidate?.avatar,
        candidateStatus: candidate?.status,
      }
    })

  return (
    <DashboardLayout title="Interview Feedback" allowedRoles={["admin"]}>
      <div className="grid gap-4 md:grid-cols-2">
        {feedbackData.map((item) => (
          <Card key={item.id} className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={item.candidateAvatar || "/placeholder.svg"} alt={item.candidateName} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {item.candidateName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-base text-card-foreground">{item.candidateName}</CardTitle>
                    <p className="text-sm text-muted-foreground">{item.jobTitle}</p>
                  </div>
                </div>
                {item.candidateStatus && <StatusBadge status={item.candidateStatus} />}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {item.score && (
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-chart-3 fill-chart-3" />
                  <span className="text-lg font-semibold text-card-foreground">{item.score}/100</span>
                </div>
              )}
              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="flex items-start gap-2">
                  <MessageSquare className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <p className="text-sm text-card-foreground">{item.feedback}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Interview Date: {item.date}</span>
                {item.managerName && <span>By: {item.managerName}</span>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
