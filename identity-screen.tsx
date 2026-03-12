"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ProgressIndicator } from "@/components/ui/progress-indicator"

import { ChevronLeft, Mail } from "lucide-react"

interface IdentityScreenProps {
  fullName: string
  email: string
  onNameChange: (value: string) => void
  onEmailChange: (value: string) => void
  onContinue: () => void
  onBack: () => void
}

export function IdentityScreen({
  fullName,
  email,
  onNameChange,
  onEmailChange,
  onContinue,
  onBack,
}: IdentityScreenProps) {
  const isValid = fullName.trim() !== "" && email.includes("@")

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
          <ProgressIndicator currentStep={6} totalSteps={7} />
        </div>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            <h1 className="mb-2 text-2xl font-semibold tracking-tight text-foreground">
              Almost there
            </h1>
            <p className="mb-6 text-muted-foreground">
              This helps us deliver your session insights.
            </p>

            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-medium text-foreground">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => onNameChange(e.target.value)}
                  placeholder="Enter your name"
                  className="h-12 rounded-xl text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => onEmailChange(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12 rounded-xl text-base"
                />
              </div>
            </div>

            {/* Magic Link Helper Text */}
            <div className="mt-6 flex items-start gap-2 rounded-lg bg-primary/5 p-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                You will receive a magic link in your email in case you lose this open tab. Please check your inbox.
              </p>
            </div>
          </div>

          <Button 
            onClick={onContinue} 
            className="mt-6 w-full py-6 text-base font-medium"
            size="lg"
            disabled={!isValid}
          >
            Complete Check-In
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
