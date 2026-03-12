"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ProgressIndicator } from "@/components/ui/progress-indicator"

import { VoiceInputButton, RecordingIndicator } from "@/components/ui/voice-input-button"
import { useVoiceInput } from "@/hooks/use-voice-input"
import { cn } from "@/lib/utils"
import { ChevronLeft } from "lucide-react"

const offersOptions = [
  "Capital",
  "Expertise",
  "Network",
  "Tools",
  "Experience",
  "Creative input",
  "Research",
]

interface OffersScreenProps {
  selected: string[]
  context: string
  onSelectionChange: (values: string[]) => void
  onContextChange: (value: string) => void
  onContinue: () => void
  onBack: () => void
}

export function OffersScreen({
  selected,
  context,
  onSelectionChange,
  onContextChange,
  onContinue,
  onBack,
}: OffersScreenProps) {
  const { isRecording, isSupported, toggleRecording } = useVoiceInput({
    onTranscript: (transcript) => onContextChange(transcript),
  })

  const toggleSelection = (item: string) => {
    if (selected.includes(item)) {
      onSelectionChange(selected.filter((s) => s !== item))
    } else {
      onSelectionChange([...selected, item])
    }
  }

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
          <ProgressIndicator currentStep={4} totalSteps={7} />
        </div>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
              What are you bringing to this gathering?
            </h1>

            <div className="mb-6 flex flex-wrap gap-2">
              {offersOptions.map((offer) => (
                <button
                  key={offer}
                  type="button"
                  onClick={() => toggleSelection(offer)}
                  className={cn(
                    "rounded-full px-4 py-2.5 text-sm font-medium transition-all",
                    selected.includes(offer)
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  )}
                >
                  {offer}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="offers-context" className="text-sm text-muted-foreground">
                Add anything more specific
              </Label>
              <div className="relative">
                <Input
                  id="offers-context"
                  value={context}
                  onChange={(e) => onContextChange(e.target.value)}
                  placeholder="Optional"
                  className="h-12 rounded-xl pr-12 text-base"
                />
                <VoiceInputButton
                  isRecording={isRecording}
                  isSupported={isSupported}
                  onClick={toggleRecording}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                />
              </div>
              <div className="h-5">
                <RecordingIndicator isRecording={isRecording} />
              </div>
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
