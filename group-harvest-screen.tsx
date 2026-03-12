"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Sparkles } from "lucide-react"
import { ProgressIndicator } from "@/components/ui/progress-indicator"


interface GroupHarvestScreenProps {
  onContinue: () => void
  onBack: () => void
}

export function GroupHarvestScreen({ onContinue, onBack }: GroupHarvestScreenProps) {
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
          <ProgressIndicator currentStep={9} totalSteps={11} />
        </div>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            {/* Header */}
            <div className="mb-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Your Pod's Shared Insights
              </h1>
            </div>

            {/* AI Summary - simplified layout */}
            <div className="rounded-xl border border-border bg-muted/30 p-5">
              <p className="mb-4 text-base leading-relaxed text-foreground">
                Your pod explored how regenerative practices can be scaled while maintaining their local character, 
                finding strong resonance around community trust as the foundation for meaningful transformation.
              </p>
              
              <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>The most impactful initiatives often resist the pressure to scale quickly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Intergenerational knowledge transfer emerged as critical to success</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Communities need practical tools to track their own progress without external metrics</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>Shared desire to continue this dialogue beyond today's session</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Continue Button */}
          <Button 
            onClick={onContinue}
            className="mt-6 w-full py-6 text-base font-medium"
            size="lg"
          >
            See Full Session Insights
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
