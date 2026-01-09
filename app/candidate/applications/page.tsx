"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/ui/status-badge"
import { mockJobs } from "@/lib/mock-data"
import { Calendar, MapPin, DollarSign, Clock } from "lucide-react"

export default function CandidateApplicationsPage() {
  // Mock applications for this candidate
  const applications = [
    {
      jobId: "1",
      status: "interview" as const,
      appliedDate: "2025-01-02",
      interviewDate: "2025-01-10",
      interviewTime: "10:00 AM",
    },
    {
      jobId: "3",
      status: "screening" as const,
      appliedDate: "2025-01-05",
    },
  ]

  return (
    <DashboardLayout title="My Applications" allowedRoles={["candidate"]}>
      <div className="space-y-4">
        {applications.map((app) => {
          const job = mockJobs.find((j) => j.id === app.jobId)
          if (!job) return null

          return (
            <Card key={app.jobId} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-card-foreground">{job.title}</h3>
                      <StatusBadge status={app.status} />
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {job.salary}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Applied: {app.appliedDate}
                      </span>
                    </div>
                  </div>

                  {app.interviewDate && (
                    <div className="p-4 rounded-lg bg-primary/10 text-center md:text-right">
                      <p className="text-xs text-muted-foreground mb-1">Interview Scheduled</p>
                      <p className="font-medium text-primary">{app.interviewDate}</p>
                      <p className="text-sm text-muted-foreground flex items-center justify-center md:justify-end gap-1 mt-1">
                        <Clock className="h-3 w-3" />
                        {app.interviewTime}
                      </p>
                    </div>
                  )}
                </div>

                {/* Timeline */}
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center gap-4 overflow-x-auto pb-2">
                    {[
                      { label: "Applied", done: true },
                      { label: "Screening", done: app.status !== "new" },
                      {
                        label: "Interview",
                        done: app.status === "interview" || app.status === "selected" || app.status === "rejected",
                      },
                      { label: "Decision", done: app.status === "selected" || app.status === "rejected" },
                    ].map((step, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div
                          className={`h-3 w-3 rounded-full ${step.done ? "bg-primary" : "bg-muted"} flex-shrink-0`}
                        />
                        <span
                          className={`text-sm whitespace-nowrap ${step.done ? "text-card-foreground" : "text-muted-foreground"}`}
                        >
                          {step.label}
                        </span>
                        {i < 3 && <div className={`w-8 h-0.5 ${step.done ? "bg-primary" : "bg-muted"}`} />}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </DashboardLayout>
  )
}
