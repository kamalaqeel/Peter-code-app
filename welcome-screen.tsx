"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Eye, Heart } from "lucide-react"

interface WelcomeScreenProps {
  onContinue: () => void
}

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col">
      <div className="mb-6 flex items-center gap-2">
        <span className="text-sm font-medium text-primary">Live Session</span>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            <h1 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
              Welcome to the Live Session
            </h1>
            <p className="mb-8 leading-relaxed text-muted-foreground">
              You're joining a guided collective intelligence session. Your reflections help create meaningful conversations.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Shield className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Your data is handled with care</p>
                  <p className="text-sm text-muted-foreground">We protect your information thoughtfully</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Eye className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">You control your visibility</p>
                  <p className="text-sm text-muted-foreground">Choose how you appear to others</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Heart className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Participation is voluntary</p>
                  <p className="text-sm text-muted-foreground">Engage at your own comfort level</p>
                </div>
              </div>
            </div>
          </div>

          <Button 
            onClick={onContinue} 
            className="mt-8 w-full py-6 text-base font-medium"
            size="lg"
          >
            Begin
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
