"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Globe } from "lucide-react"
import { ProgressIndicator } from "@/components/ui/progress-indicator"


interface SessionHarvestScreenProps {
  onContinue: () => void
  onBack: () => void
}

export function SessionHarvestScreen({ onContinue, onBack }: SessionHarvestScreenProps) {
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
            <div className="mb-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Insights from the Whole Room
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Patterns and themes from all 12 pods
              </p>
            </div>

            {/* AI Summary */}
            <div className="rounded-xl border border-border bg-muted/30 p-5">
              <div className="space-y-4 text-base leading-relaxed text-foreground">
                <p>
                  Across all conversations today, participants consistently highlighted the need for 
                  <strong> new models of collaboration</strong> that honor both individual autonomy and 
                  collective wellbeing. Many groups grappled with how to create economic systems 
                  that don't replicate extractive patterns.
                </p>
                <p>
                  A surprising pattern emerged around <strong>the role of technology</strong> — rather than 
                  viewing it as a solution, most groups saw technology as a tool that needs to be 
                  carefully governed by community values. There was skepticism about tech-first approaches 
                  and a preference for relationship-first models.
                </p>
                <p>
                  <strong>Youth engagement</strong> surfaced repeatedly as both a challenge and an opportunity. 
                  Multiple pods noted the disconnect between institutional timelines and the urgency 
                  felt by younger generations. Creating pathways for meaningful participation emerged 
                  as a priority.
                </p>
                <p>
                  The room expressed a collective desire for <strong>concrete next steps</strong> — not just 
                  inspiration, but actionable frameworks that can be adapted to different contexts. 
                  There's appetite for continued connection and collaboration beyond this session.
                </p>
              </div>
            </div>

            {/* Shared Patterns */}
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Shared Patterns
              </h3>
              <div className="space-y-3">
                {[
                  { theme: "New Collaboration Models", mentions: 9 },
                  { theme: "Technology Governance", mentions: 7 },
                  { theme: "Youth Pathways", mentions: 8 },
                  { theme: "Actionable Frameworks", mentions: 11 },
                  { theme: "Relationship-First Approaches", mentions: 6 },
                ].map((pattern) => (
                  <div
                    key={pattern.theme}
                    className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
                  >
                    <span className="text-sm font-medium text-foreground">{pattern.theme}</span>
                    <span className="text-xs text-muted-foreground">{pattern.mentions} pods</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Continue Button */}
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
