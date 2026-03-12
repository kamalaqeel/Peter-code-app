"use client"

import { Mic, MicOff } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoiceInputButtonProps {
  isRecording: boolean
  isSupported: boolean
  onClick: () => void
  className?: string
}

export function VoiceInputButton({
  isRecording,
  isSupported,
  onClick,
  className,
}: VoiceInputButtonProps) {
  if (!isSupported) {
    return null
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full transition-all",
        isRecording
          ? "animate-pulse bg-red-100 text-red-600"
          : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground",
        className
      )}
      aria-label={isRecording ? "Stop recording" : "Start voice input"}
    >
      {isRecording ? (
        <MicOff className="h-4 w-4" />
      ) : (
        <Mic className="h-4 w-4" />
      )}
    </button>
  )
}

interface RecordingIndicatorProps {
  isRecording: boolean
}

export function RecordingIndicator({ isRecording }: RecordingIndicatorProps) {
  if (!isRecording) return null

  return (
    <div className="flex items-center gap-2 text-sm text-red-600">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
      </span>
      Recording...
    </div>
  )
}
