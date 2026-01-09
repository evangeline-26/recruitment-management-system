"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, Video, VideoOff, Mic, MicOff, Monitor, Phone, MessageSquare, Send, Users } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function LiveInterviewPage() {
  const router = useRouter()
  const [isMicOn, setIsMicOn] = useState(true)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [hasJoined, setHasJoined] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<{ sender: string; text: string }[]>([
    { sender: "Mike Chen", text: "Hello! We'll begin in just a moment." },
  ])

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { sender: "You", text: message }])
      setMessage("")
    }
  }

  const handleEndCall = () => {
    router.push("/candidate/interviews")
  }

  // Pre-join screen
  if (!hasJoined) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="bg-card border-border max-w-xl w-full">
          <CardContent className="pt-8 space-y-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Brain className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">RecruitAI</span>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold text-card-foreground">Join Live Interview</h2>
              <p className="text-muted-foreground mt-2">Senior Frontend Developer Position</p>
            </div>

            {/* Camera Preview */}
            <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Video className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Camera Preview</p>
              </div>
            </div>

            {/* Device Controls */}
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
            </div>

            {/* Join Info */}
            <div className="p-4 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-card-foreground">Interviewer</p>
                  <p className="text-sm text-muted-foreground">Mike Chen - Interview Manager</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => router.push("/candidate/interviews")}
              >
                Cancel
              </Button>
              <Button className="flex-1" onClick={() => setHasJoined(true)}>
                Join Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // In-call screen
  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <Brain className="h-6 w-6 text-primary" />
          <span className="font-semibold text-foreground">Live Interview</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          In Progress
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Video Section */}
        <div className="flex-1 p-4 flex flex-col">
          {/* Main Video (Interviewer) */}
          <div className="flex-1 bg-secondary rounded-lg flex items-center justify-center relative">
            <div className="text-center">
              <Video className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg font-medium text-card-foreground">Mike Chen</p>
              <p className="text-sm text-muted-foreground">Interview Manager</p>
            </div>

            {/* Self View */}
            <div className="absolute bottom-4 right-4 w-48 aspect-video bg-background rounded-lg border border-border flex items-center justify-center">
              <p className="text-xs text-muted-foreground">You</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 py-4">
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
            <Button variant="destructive" size="lg" className="rounded-full h-14 w-14" onClick={handleEndCall}>
              <Phone className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Chat Section */}
        <div className="w-80 border-l border-border flex flex-col bg-card">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-card-foreground flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Chat
            </h3>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === "You" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-lg ${
                    msg.sender === "You" ? "bg-primary text-primary-foreground" : "bg-secondary text-card-foreground"
                  }`}
                >
                  <p className="text-xs font-medium mb-1">{msg.sender}</p>
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="bg-secondary border-border"
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <Button size="icon" onClick={handleSendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
