"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ProgressIndicator } from "@/components/ui/progress-indicator"

import { VoiceInputButton, RecordingIndicator } from "@/components/ui/voice-input-button"
import { useVoiceInput } from "@/hooks/use-voice-input"
import { ChevronLeft } from "lucide-react"

const roles = [
  "Founder / Builder",
  "Investor / Capital Steward",
  "Advisor / Mentor",
  "Operator",
  "Creative",
  "Researcher",
  "Community Weaver",
  "Other",
]

interface RoleScreenProps {
  role: string
  roleContext: string
  onRoleChange: (value: string) => void
  onContextChange: (value: string) => void
  onContinue: () => void
  onBack: () => void
}

export function RoleScreen({
  role,
  roleContext,
  onRoleChange,
  onContextChange,
  onContinue,
  onBack,
}: RoleScreenProps) {
  const { isRecording, isSupported, toggleRecording } = useVoiceInput({
    onTranscript: (transcript) => onContextChange(transcript),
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
          <ProgressIndicator currentStep={2} totalSteps={7} />
        </div>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
              How do you see your role right now?
            </h1>

            <div className="space-y-5">
              <Select value={role} onValueChange={onRoleChange}>
                <SelectTrigger className="h-12 rounded-xl text-base">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r} value={r} className="text-base">
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="space-y-2">
                <Label htmlFor="context" className="text-sm text-muted-foreground">
                  Add more context about your role
                </Label>
                <div className="relative">
                  <Input
                    id="context"
                    value={roleContext}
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
          </div>

          <Button 
            onClick={onContinue} 
            className="mt-6 w-full py-6 text-base font-medium"
            size="lg"
            disabled={!role}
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
