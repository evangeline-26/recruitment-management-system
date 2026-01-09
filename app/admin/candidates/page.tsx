"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { StatusBadge } from "@/components/ui/status-badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { mockCandidates, type Candidate } from "@/lib/mock-data"
import { Search, FileText, CheckCircle, XCircle, Calendar, Eye } from "lucide-react"

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)
  const [isScheduleDialogOpen, setIsScheduleDialogOpen] = useState(false)
  const [scheduleData, setScheduleData] = useState({ date: "", time: "" })

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || candidate.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStatusChange = (candidateId: string, newStatus: Candidate["status"]) => {
    setCandidates(candidates.map((c) => (c.id === candidateId ? { ...c, status: newStatus } : c)))
    setSelectedCandidate(null)
  }

  const handleScheduleInterview = () => {
    if (selectedCandidate && scheduleData.date && scheduleData.time) {
      setCandidates(
        candidates.map((c) =>
          c.id === selectedCandidate.id
            ? { ...c, interviewDate: scheduleData.date, interviewTime: scheduleData.time, status: "interview" }
            : c,
        ),
      )
      setIsScheduleDialogOpen(false)
      setScheduleData({ date: "", time: "" })
    }
  }

  return (
    <DashboardLayout title="Candidates" allowedRoles={["admin"]}>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search candidates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-secondary border-border"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-40 bg-secondary border-border">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="screening">Screening</SelectItem>
            <SelectItem value="interview">Interview</SelectItem>
            <SelectItem value="selected">Selected</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Candidates Table */}
      <Card className="bg-card border-border">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Candidate</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Applied For</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Documents</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground">Interview</th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCandidates.map((candidate) => (
                  <tr key={candidate.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={candidate.avatar || "/placeholder.svg"} alt={candidate.name} />
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            {candidate.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-card-foreground">{candidate.name}</p>
                          <p className="text-sm text-muted-foreground">{candidate.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-card-foreground">{candidate.appliedJob}</p>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-1">
                        {Object.entries(candidate.documents).map(([doc, uploaded]) => (
                          <span
                            key={doc}
                            className={`inline-flex items-center justify-center w-6 h-6 rounded text-xs ${
                              uploaded ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"
                            }`}
                            title={doc.replace(/([A-Z])/g, " $1").trim()}
                          >
                            {uploaded ? <CheckCircle className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={candidate.status} />
                    </td>
                    <td className="p-4">
                      {candidate.interviewDate ? (
                        <div className="text-sm">
                          <p className="text-card-foreground">{candidate.interviewDate}</p>
                          <p className="text-muted-foreground">{candidate.interviewTime}</p>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">Not scheduled</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => setSelectedCandidate(candidate)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedCandidate(candidate)
                            setIsScheduleDialogOpen(true)
                          }}
                        >
                          <Calendar className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Candidate Details Dialog */}
      <Dialog
        open={selectedCandidate !== null && !isScheduleDialogOpen}
        onOpenChange={() => setSelectedCandidate(null)}
      >
        <DialogContent className="bg-card border-border max-w-lg">
          {selectedCandidate && (
            <>
              <DialogHeader>
                <DialogTitle className="text-card-foreground">Candidate Details</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={selectedCandidate.avatar || "/placeholder.svg"} alt={selectedCandidate.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                      {selectedCandidate.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-semibold text-card-foreground">{selectedCandidate.name}</h3>
                    <p className="text-muted-foreground">{selectedCandidate.email}</p>
                    <p className="text-sm text-muted-foreground">{selectedCandidate.phone}</p>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/50">
                  <p className="text-sm text-muted-foreground mb-1">Applied For</p>
                  <p className="font-medium text-card-foreground">{selectedCandidate.appliedJob}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Documents</p>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(selectedCandidate.documents).map(([doc, uploaded]) => (
                      <div
                        key={doc}
                        className={`flex items-center gap-2 p-2 rounded-lg ${
                          uploaded ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                        <span className="text-sm capitalize">{doc.replace(/([A-Z])/g, " $1").trim()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedCandidate.feedback && (
                  <div className="p-4 rounded-lg bg-secondary/50">
                    <p className="text-sm text-muted-foreground mb-1">Interview Feedback</p>
                    <p className="text-card-foreground">{selectedCandidate.feedback}</p>
                    {selectedCandidate.score && (
                      <p className="text-sm text-primary mt-2">Score: {selectedCandidate.score}/100</p>
                    )}
                  </div>
                )}

                <div className="flex gap-2 pt-4">
                  <Button
                    className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                    onClick={() => handleStatusChange(selectedCandidate.id, "selected")}
                  >
                    Select
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 bg-transparent"
                    onClick={() => handleStatusChange(selectedCandidate.id, "interview")}
                  >
                    Next Round
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 text-destructive hover:text-destructive bg-transparent"
                    onClick={() => handleStatusChange(selectedCandidate.id, "rejected")}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Schedule Interview Dialog */}
      <Dialog open={isScheduleDialogOpen} onOpenChange={setIsScheduleDialogOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">Schedule Interview</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={scheduleData.date}
                onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
                className="bg-secondary border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Select
                value={scheduleData.time}
                onValueChange={(value) => setScheduleData({ ...scheduleData, time: value })}
              >
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="9:00 AM">9:00 AM</SelectItem>
                  <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                  <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                  <SelectItem value="1:00 PM">1:00 PM</SelectItem>
                  <SelectItem value="2:00 PM">2:00 PM</SelectItem>
                  <SelectItem value="3:00 PM">3:00 PM</SelectItem>
                  <SelectItem value="4:00 PM">4:00 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsScheduleDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleScheduleInterview}>Schedule</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  )
}
