"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Star } from "lucide-react"
import { ProgressIndicator } from "@/components/ui/progress-indicator"

import { VoiceInputButton, RecordingIndicator } from "@/components/ui/voice-input-button"
import { useVoiceInput } from "@/hooks/use-voice-input"

interface FeedbackScreenProps {
  onBack: () => void
}

export function FeedbackScreen({ onBack }: FeedbackScreenProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [reflection, setReflection] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    isRecording,
    isSupported,
    toggleRecording,
  } = useVoiceInput({
    onTranscript: (text) => setReflection((prev) => prev + " " + text),
  })

  const handleSubmit = () => {
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-[calc(100vh-3rem)] flex-col">

        {/* Navigation */}
        <div className="mb-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <ProgressIndicator currentStep={11} totalSteps={11} />
          </div>
        </div>

        <Card className="flex-1 border-0 shadow-sm">
          <CardContent className="flex h-full flex-col items-center justify-center p-6 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Star className="h-8 w-8 fill-primary text-primary" />
            </div>
            <h1 className="mb-3 text-2xl font-semibold tracking-tight text-foreground">
              Thank You
            </h1>
            <p className="mb-8 text-muted-foreground">
              Your feedback helps us create better experiences for everyone.
            </p>
            <Button 
              className="w-full py-6 text-base font-medium"
              size="lg"
              onClick={() => window.open("https://wefield.io", "_blank")}
            >
              Continue
            </Button>
          </CardContent>
        </Card>

        {/* Branding at bottom of screen */}
        <p className="mt-auto py-6 text-center text-sm text-muted-foreground">
          Powered by WeField
        </p>
      </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col">

      {/* Navigation */}
      <div className="mb-4 flex items-center gap-3">
        <button
          onClick={onBack}
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Go back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex-1">
          <ProgressIndicator currentStep={10} totalSteps={11} />
        </div>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            {/* Header */}
            <div className="mb-8 text-center">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Rate Your Experience
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Help us improve future sessions
              </p>
            </div>

            {/* Star Rating */}
            <div className="mb-8">
              <p className="mb-4 text-center text-sm font-medium text-foreground">
                How was your experience?
              </p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="p-1 transition-transform hover:scale-110"
                    aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                  >
                    <Star
                      className={`h-10 w-10 transition-colors ${
                        star <= (hoveredRating || rating)
                          ? "fill-amber-400 text-amber-400"
                          : "fill-muted text-muted"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Reflection Input */}
            <div>
              <p className="mb-3 text-sm font-medium text-foreground">
                Leave a short reflection
              </p>
              <div className="relative">
                <Textarea
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  placeholder="What will you take away from today's session?"
                  className="min-h-[100px] resize-none rounded-xl border-border bg-background p-4 pr-14 text-base leading-relaxed placeholder:text-muted-foreground/60 focus-visible:ring-primary"
                />
                <div className="absolute bottom-3 right-3">
                  <VoiceInputButton
                    isRecording={isRecording}
                    isSupported={isSupported}
                    onClick={toggleRecording}
                  />
                </div>
              </div>
              <RecordingIndicator isRecording={isRecording} />
            </div>
          </div>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            disabled={rating === 0}
            className="mt-6 w-full py-6 text-base font-medium"
            size="lg"
          >
            Submit
          </Button>
        </CardContent>
      </Card>

      {/* Branding at bottom of screen */}
      <p className="mt-auto py-6 text-center text-sm text-muted-foreground">
        Powered by WeField
      </p>
    </div>
  )
}
