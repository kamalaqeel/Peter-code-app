"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { ProgressIndicator } from "@/components/ui/progress-indicator"

import { ChevronLeft, X, RefreshCw } from "lucide-react"

interface ConsentScreenProps {
  consentToMatch: boolean
  visibility: "public" | "anonymous"
  avatarName: string
  onConsentChange: (value: boolean) => void
  onVisibilityChange: (value: "public" | "anonymous") => void
  onAvatarNameChange: (value: string) => void
  onContinue: () => void
  onBack: () => void
}

const randomNames = [
  "Wandering Oak",
  "Quiet River",
  "Morning Fern",
  "Silver Moss",
  "Gentle Breeze",
  "Amber Light",
  "Drifting Cloud",
  "Hidden Valley",
  "Soft Meadow",
  "Evening Star",
  "Wild Sage",
  "Dancing Leaf",
]

export function ConsentScreen({
  consentToMatch,
  visibility,
  avatarName,
  onConsentChange,
  onVisibilityChange,
  onAvatarNameChange,
  onContinue,
  onBack,
}: ConsentScreenProps) {
  const [showAvatarModal, setShowAvatarModal] = useState(false)
  const [tempAvatarName, setTempAvatarName] = useState(avatarName)

  const generateRandomName = () => {
    const randomIndex = Math.floor(Math.random() * randomNames.length)
    setTempAvatarName(randomNames[randomIndex])
  }

  const handleVisibilityChange = (value: "public" | "anonymous") => {
    onVisibilityChange(value)
    if (value === "anonymous") {
      setTempAvatarName(avatarName || "")
      setShowAvatarModal(true)
    }
  }

  const handleConfirmAvatar = () => {
    onAvatarNameChange(tempAvatarName)
    setShowAvatarModal(false)
  }

  const handleCloseModal = () => {
    if (!avatarName) {
      onVisibilityChange("public")
    }
    setShowAvatarModal(false)
  }

  useEffect(() => {
    if (showAvatarModal && !tempAvatarName) {
      generateRandomName()
    }
  }, [showAvatarModal])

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
          <ProgressIndicator currentStep={5} totalSteps={7} />
        </div>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
              Consent & Visibility
            </h1>

            <div className="space-y-8">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="consent"
                  checked={consentToMatch}
                  onCheckedChange={(checked) => onConsentChange(checked === true)}
                  className="mt-0.5"
                />
                <Label
                  htmlFor="consent"
                  className="cursor-pointer text-base leading-relaxed text-foreground"
                >
                  I consent to being matched with others for relevant conversations
                </Label>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-medium text-foreground">
                  Visibility preference
                </Label>
                <RadioGroup
                  value={visibility}
                  onValueChange={(v) => handleVisibilityChange(v as "public" | "anonymous")}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="public" id="public" />
                    <Label
                      htmlFor="public"
                      className="cursor-pointer text-base text-foreground"
                    >
                      Public name
                    </Label>
                  </div>
                  <div className="flex items-center gap-3">
                    <RadioGroupItem value="anonymous" id="anonymous" />
                    <div className="flex flex-col">
                      <Label
                        htmlFor="anonymous"
                        className="cursor-pointer text-base text-foreground"
                      >
                        Anonymous (choose avatar name)
                      </Label>
                      {visibility === "anonymous" && avatarName && (
                        <span className="mt-0.5 text-sm text-muted-foreground">
                          Appearing as "{avatarName}"
                        </span>
                      )}
                    </div>
                  </div>
                </RadioGroup>
              </div>

              <p className="text-sm text-muted-foreground">
                You can change these settings later.
              </p>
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

      {/* Avatar Name Modal */}
      {showAvatarModal && (
        <div 
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40"
          onClick={handleCloseModal}
        >
          <div 
            className="w-full max-w-md animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="rounded-b-none rounded-t-2xl border-0 shadow-xl">
              <CardContent className="p-5">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Choose an Avatar Name</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Select how you'd like to appear to others.
                    </p>
                  </div>
                  <button
                    onClick={handleCloseModal}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      value={tempAvatarName}
                      onChange={(e) => setTempAvatarName(e.target.value)}
                      placeholder="Enter an avatar name..."
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={generateRandomName}
                      className="shrink-0"
                      aria-label="Generate random name"
                    >
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>

                  <Button 
                    onClick={handleConfirmAvatar}
                    disabled={!tempAvatarName.trim()}
                    className="w-full py-5 text-base font-medium"
                    size="lg"
                  >
                    Confirm
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
