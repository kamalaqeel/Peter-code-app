"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"


interface HarvestProcessingScreenProps {
  onComplete: () => void
}

export function HarvestProcessingScreen({ onComplete }: HarvestProcessingScreenProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      onComplete()
    }, 4000)
    return () => clearTimeout(timer)
  }, [onComplete])

  if (!mounted) {
    return null
  }

  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-sm font-medium text-primary">Live Session</span>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col items-center justify-center p-6 text-center">
          <div className="mb-8">
            <div className="relative mx-auto mb-6 h-16 w-16">
              <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
              <div className="absolute inset-2 animate-pulse rounded-full bg-primary/30" />
              <div className="absolute inset-4 rounded-full bg-primary/50" />
            </div>

            <h1 className="mb-3 text-xl font-semibold tracking-tight text-foreground">
              Gathering your group's insights...
            </h1>
            <p className="text-muted-foreground">
              We're synthesizing your pod's reflections.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Branding at bottom of screen */}
      <p className="mt-auto py-6 text-center text-sm text-muted-foreground">
        Powered by WeField
      </p>
    </div>
  )
}
