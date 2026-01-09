"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { interviewQuestions } from "@/lib/mock-data"
import { Clock, ChevronRight, Brain, CheckCircle, Mic, MicOff, Video, VideoOff } from "lucide-react"

export default function AutomatedInterviewPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [timeLeft, setTimeLeft] = useState(interviewQuestions[0].timeLimit)
  const [answers, setAnswers] = useState<string[]>(Array(interviewQuestions.length).fill(""))
  const [isRecording, setIsRecording] = useState(false)
  const [isMicOn, setIsMicOn] = useState(true)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isCompleted, setIsCompleted] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)

  const question = interviewQuestions[currentQuestion]

  // Timer countdown
  useEffect(() => {
    if (!hasStarted || isCompleted) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Auto-advance to next question when time runs out
          if (currentQuestion < interviewQuestions.length - 1) {
            setCurrentQuestion((prev) => prev + 1)
            return interviewQuestions[currentQuestion + 1].timeLimit
          } else {
            setIsCompleted(true)
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [currentQuestion, hasStarted, isCompleted])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleNext = useCallback(() => {
    if (currentQuestion < interviewQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setTimeLeft(interviewQuestions[currentQuestion + 1].timeLimit)
      setIsRecording(false)
    } else {
      setIsCompleted(true)
    }
  }, [currentQuestion])

  const handleAnswerChange = (value: string) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = value
    setAnswers(newAnswers)
  }

  const handleFinish = () => {
    router.push("/candidate")
  }

  // Pre-interview screen
  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="bg-card border-border max-w-2xl w-full">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
              <Brain className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-2xl text-card-foreground">AI-Powered Interview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-center text-muted-foreground">
              {"You're about to begin an automated general interview. Please read the instructions carefully before"}{" "}
              starting.
            </p>

            <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
              <h3 className="font-semibold text-card-foreground">Instructions:</h3>
              <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
                <li>You will be asked {interviewQuestions.length} questions</li>
                <li>Each question has a time limit displayed on screen</li>
                <li>You can type your answer or record a video response</li>
                <li>Click {'"Next"'} to move to the next question</li>
                <li>The interview will auto-submit when all questions are answered</li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-secondary/50 text-center">
                <p className="text-2xl font-bold text-card-foreground">{interviewQuestions.length}</p>
                <p className="text-sm text-muted-foreground">Questions</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 text-center">
                <p className="text-2xl font-bold text-card-foreground">
                  {Math.ceil(interviewQuestions.reduce((acc, q) => acc + q.timeLimit, 0) / 60)} min
                </p>
                <p className="text-sm text-muted-foreground">Total Duration</p>
              </div>
            </div>

            <div className="flex justify-center gap-4 pt-4">
              <Button variant="outline" onClick={() => router.push("/candidate/interviews")}>
                Cancel
              </Button>
              <Button onClick={() => setHasStarted(true)}>Start Interview</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Completed screen
  if (isCompleted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="bg-card border-border max-w-lg w-full">
          <CardContent className="pt-8 text-center space-y-6">
            <div className="mx-auto p-4 rounded-full bg-accent/10 w-fit">
              <CheckCircle className="h-16 w-16 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-card-foreground">Interview Completed!</h2>
              <p className="text-muted-foreground mt-2">
                Thank you for completing the automated interview. Our team will review your responses and get back to
                you soon.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50">
              <p className="text-sm text-muted-foreground">Questions Answered</p>
              <p className="text-2xl font-bold text-primary">
                {answers.filter((a) => a.length > 0).length}/{interviewQuestions.length}
              </p>
            </div>
            <Button onClick={handleFinish} className="w-full">
              Return to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Interview in progress
  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">RecruitAI Interview</span>
          </div>
          <div
            className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              timeLeft <= 30 ? "bg-destructive/20 text-destructive" : "bg-primary/20 text-primary"
            }`}
          >
            <Clock className="h-5 w-5" />
            <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>
              Question {currentQuestion + 1} of {interviewQuestions.length}
            </span>
            <span>{question.category}</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / interviewQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-xl text-card-foreground leading-relaxed">{question.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Video Preview */}
            <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center relative">
              <div className="text-center">
                <Video className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Your Camera Preview</p>
              </div>
              {isRecording && (
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-destructive text-destructive-foreground text-sm">
                  <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
                  Recording
                </div>
              )}
            </div>

            {/* Video Controls */}
            <div className="flex justify-center gap-4">
              <Button
                variant={isMicOn ? "secondary" : "destructive"}
                size="lg"
                className="rounded-full h-12 w-12"
                onClick={() => setIsMicOn(!isMicOn)}
              >
                {isMicOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
              </Button>
              <Button
                variant={isVideoOn ? "secondary" : "destructive"}
                size="lg"
                className="rounded-full h-12 w-12"
                onClick={() => setIsVideoOn(!isVideoOn)}
              >
                {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
              </Button>
              <Button
                variant={isRecording ? "destructive" : "default"}
                size="lg"
                className="px-6"
                onClick={() => setIsRecording(!isRecording)}
              >
                {isRecording ? "Stop Recording" : "Start Recording"}
              </Button>
            </div>

            {/* Text Answer */}
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Or type your answer:</p>
              <Textarea
                value={answers[currentQuestion]}
                onChange={(e) => handleAnswerChange(e.target.value)}
                placeholder="Type your response here..."
                className="bg-secondary border-border min-h-[120px]"
              />
            </div>

            {/* Navigation */}
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                disabled={currentQuestion === 0}
                onClick={() => {
                  setCurrentQuestion((prev) => prev - 1)
                  setTimeLeft(interviewQuestions[currentQuestion - 1].timeLimit)
                }}
              >
                Previous
              </Button>
              <Button onClick={handleNext}>
                {currentQuestion === interviewQuestions.length - 1 ? "Submit Interview" : "Next Question"}
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Question Navigation */}
        <div className="flex justify-center gap-2">
          {interviewQuestions.map((_, i) => (
            <button
              key={i}
              className={`h-3 w-3 rounded-full transition-colors ${
                i === currentQuestion
                  ? "bg-primary"
                  : i < currentQuestion
                    ? "bg-accent"
                    : answers[i]
                      ? "bg-primary/50"
                      : "bg-muted"
              }`}
              onClick={() => {
                setCurrentQuestion(i)
                setTimeLeft(interviewQuestions[i].timeLimit)
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
