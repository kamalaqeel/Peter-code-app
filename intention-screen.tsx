"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { ProgressIndicator } from "@/components/ui/progress-indicator"

import { VoiceInputButton, RecordingIndicator } from "@/components/ui/voice-input-button"
import { useVoiceInput } from "@/hooks/use-voice-input"
import { ChevronLeft } from "lucide-react"

interface IntentionScreenProps {
  value: string
  onChange: (value: string) => void
  onContinue: () => void
  onBack: () => void
}

export function IntentionScreen({ value, onChange, onContinue, onBack }: IntentionScreenProps) {
  const { isRecording, isSupported, toggleRecording } = useVoiceInput({
    onTranscript: (transcript) => onChange(transcript),
  })

  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col">

      <div className="mb-4 flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Go back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex-1">
          <ProgressIndicator currentStep={1} totalSteps={7} />
        </div>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
              What future are you here to help create?
            </h1>

            <div className="relative">
              <Textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="A regenerative economy that supports local communities..."
                className="min-h-[100px] resize-none rounded-xl border-border bg-background p-4 pr-14 text-base leading-relaxed placeholder:text-muted-foreground/60 focus-visible:ring-primary"
              />
              <VoiceInputButton
                isRecording={isRecording}
                isSupported={isSupported}
                onClick={toggleRecording}
                className="absolute bottom-3 right-3"
              />
            </div>
            <div className="mt-2 h-5">
              <RecordingIndicator isRecording={isRecording} />
            </div>
          </div>

          <Button 
            onClick={onContinue} 
            className="mt-6 w-full py-6 text-base font-medium"
            size="lg"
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
