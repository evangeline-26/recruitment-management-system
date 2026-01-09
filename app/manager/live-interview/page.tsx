"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Video, Mic, MicOff, VideoOff, Monitor, Phone, MessageSquare } from "lucide-react"

export default function LiveInterviewPage() {
  const [isMicOn, setIsMicOn] = useState(true)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [notes, setNotes] = useState("")

  return (
    <DashboardLayout title="Live Interview" allowedRoles={["manager"]}>
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Video Area */}
        <div className="lg:col-span-2 space-y-4">
          {/* Main Video */}
          <Card className="bg-card border-border overflow-hidden">
            <div className="aspect-video bg-secondary flex items-center justify-center relative">
              <div className="text-center">
                <Video className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Candidate Video Feed</p>
                <p className="text-sm text-muted-foreground mt-1">Emily Watson - Senior Frontend Developer</p>
              </div>
              {/* Self view */}
              <div className="absolute bottom-4 right-4 w-48 aspect-video bg-background rounded-lg border border-border flex items-center justify-center">
                <p className="text-xs text-muted-foreground">Your Camera</p>
              </div>
            </div>
          </Card>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <Button
              variant={isMicOn ? "secondary" : "destructive"}
              size="lg"
              className="rounded-full h-14 w-14"
              onClick={() => setIsMicOn(!isMicOn)}
            >
              {isMicOn ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
            </Button>
            <Button
              variant={isVideoOn ? "secondary" : "destructive"}
              size="lg"
              className="rounded-full h-14 w-14"
              onClick={() => setIsVideoOn(!isVideoOn)}
            >
              {isVideoOn ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
            </Button>
            <Button variant="secondary" size="lg" className="rounded-full h-14 w-14">
              <Monitor className="h-6 w-6" />
            </Button>
            <Button variant="destructive" size="lg" className="rounded-full h-14 w-14">
              <Phone className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Notes Panel */}
        <div className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-card-foreground">
                <MessageSquare className="h-5 w-5 text-primary" />
                Interview Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Take notes during the interview..."
                className="bg-secondary border-border min-h-[300px]"
              />
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base text-card-foreground">Quick Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                "Tell me about your experience",
                "Describe a challenging project",
                "How do you handle deadlines?",
                "Any questions for us?",
              ].map((question, i) => (
                <Button key={i} variant="ghost" className="w-full justify-start text-left h-auto py-2 text-sm">
                  {question}
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
