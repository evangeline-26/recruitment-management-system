"use client"

import { useState } from "react"
import Link from "next/link"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { mockInterviews, type Interview } from "@/lib/mock-data"
import { Video, Calendar, Clock, User, Play, MessageSquare } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"

export default function ManagerInterviewsPage() {
  const [interviews, setInterviews] = useState<Interview[]>(mockInterviews.filter((i) => i.managerId === "2"))
  const [feedbackDialog, setFeedbackDialog] = useState<Interview | null>(null)
  const [feedbackData, setFeedbackData] = useState({ feedback: "", score: "" })

  const scheduledInterviews = interviews.filter((i) => i.status === "scheduled")
  const completedInterviews = interviews.filter((i) => i.status === "completed")

  const handleSubmitFeedback = () => {
    if (feedbackDialog && feedbackData.feedback && feedbackData.score) {
      setInterviews(
        interviews.map((i) =>
          i.id === feedbackDialog.id
            ? {
                ...i,
                status: "completed" as const,
                feedback: feedbackData.feedback,
                score: Number.parseInt(feedbackData.score),
              }
            : i,
        ),
      )
      setFeedbackDialog(null)
      setFeedbackData({ feedback: "", score: "" })
    }
  }

  return (
    <DashboardLayout title="My Interviews" allowedRoles={["manager"]}>
      <div className="space-y-8">
        {/* Scheduled Interviews */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Scheduled Interviews</h2>
          {scheduledInterviews.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {scheduledInterviews.map((interview) => (
                <Card key={interview.id} className="bg-card border-border">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Video className="h-5 w-5 text-primary" />
                        <CardTitle className="text-base text-card-foreground">Live Interview</CardTitle>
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
                    <div className="flex gap-2 pt-2">
                      <Link href="/manager/live-interview" className="flex-1">
                        <Button className="w-full" size="sm">
                          <Play className="mr-2 h-4 w-4" />
                          Start Interview
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" onClick={() => setFeedbackDialog(interview)}>
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">No scheduled interviews</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Completed Interviews */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Completed Interviews</h2>
          {completedInterviews.length > 0 ? (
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
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {interview.date}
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
          ) : (
            <Card className="bg-card border-border">
              <CardContent className="py-8 text-center">
                <p className="text-muted-foreground">No completed interviews yet</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Feedback Dialog */}
      <Dialog open={feedbackDialog !== null} onOpenChange={() => setFeedbackDialog(null)}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Submit Interview Feedback</DialogTitle>
          </DialogHeader>
          {feedbackDialog && (
            <div className="space-y-4 mt-4">
              <div className="p-4 rounded-lg bg-secondary/50">
                <p className="font-medium text-card-foreground">{feedbackDialog.candidateName}</p>
                <p className="text-sm text-muted-foreground">{feedbackDialog.jobTitle}</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="score">Score (0-100)</Label>
                <Input
                  id="score"
                  type="number"
                  min="0"
                  max="100"
                  value={feedbackData.score}
                  onChange={(e) => setFeedbackData({ ...feedbackData, score: e.target.value })}
                  className="bg-secondary border-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="feedback">Feedback</Label>
                <Textarea
                  id="feedback"
                  value={feedbackData.feedback}
                  onChange={(e) => setFeedbackData({ ...feedbackData, feedback: e.target.value })}
                  placeholder="Provide detailed feedback about the candidate's performance..."
                  className="bg-secondary border-border min-h-[120px]"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setFeedbackDialog(null)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitFeedback}>Submit Feedback</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
