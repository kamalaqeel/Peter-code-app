"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Users, MapPin, X, Check, ArrowLeft, MessageCircle, Star } from "lucide-react"
import { ProgressIndicator } from "@/components/ui/progress-indicator"

import { VoiceInputButton, RecordingIndicator } from "@/components/ui/voice-input-button"
import { useVoiceInput } from "@/hooks/use-voice-input"

interface Participant {
  id: string
  name: string
  initials: string
  intention: string
  role: string
  needs: string[]
  offers: string[]
  isPresent: boolean
}

interface WaitingScreenProps {
  participantName: string
  avatarName?: string
  onContinue: (harvest: string, podRating: number) => void
  onBack: () => void
}

const podParticipants: Participant[] = [
  {
    id: "1",
    name: "Maya Chen",
    initials: "MC",
    intention: "Building regenerative food systems that nourish communities and ecosystems alike.",
    role: "Practitioner",
    needs: ["Funding pathways", "Technical partners"],
    offers: ["Community organizing experience", "Local network connections"],
    isPresent: false
  },
  {
    id: "2",
    name: "Jordan Lee",
    initials: "JL",
    intention: "Exploring how technology can amplify local resilience without extracting value.",
    role: "Researcher",
    needs: ["Community case studies", "Implementation partners"],
    offers: ["Research methodology", "Data analysis"],
    isPresent: false
  },
  {
    id: "3",
    name: "Alex Santos",
    initials: "AS",
    intention: "Creating pathways for youth to engage in community-led economic development.",
    role: "Organizer",
    needs: ["Mentorship", "Curriculum resources"],
    offers: ["Youth engagement expertise", "Workshop facilitation"],
    isPresent: false
  },
  {
    id: "4",
    name: "Sam Rivera",
    initials: "SR",
    intention: "Designing financial tools that support cooperative ownership models.",
    role: "Designer",
    needs: ["Legal guidance", "Pilot communities"],
    offers: ["UX design skills", "Financial modeling"],
    isPresent: false
  },
]

const conversationStarters = [
  "What drew you to this particular topic today?",
  "What would success look like for your community in the next year?"
]

export function WaitingScreen({ participantName, avatarName, onContinue, onBack }: WaitingScreenProps) {
  const [mounted, setMounted] = useState(false)
  const [isAssigned, setIsAssigned] = useState(false)
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null)
  const [hasJoined, setHasJoined] = useState(false)
  const [showHarvest, setShowHarvest] = useState(false)
  const [harvestText, setHarvestText] = useState("")
  const [podRating, setPodRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [participants, setParticipants] = useState(podParticipants)

  const {
    isRecording,
    isSupported,
    toggleRecording,
  } = useVoiceInput({
    onTranscript: (text) => setHarvestText((prev) => prev + " " + text),
  })

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setIsAssigned(true)
    }, 4000)
    return () => clearTimeout(timer)
  }, [])

  // Simulate other participants joining after the current user joins
  useEffect(() => {
    if (hasJoined) {
      const timers: NodeJS.Timeout[] = []
      participants.forEach((_, index) => {
        const timer = setTimeout(() => {
          setParticipants(prev => 
            prev.map((p, i) => i === index ? { ...p, isPresent: true } : p)
          )
        }, 1500 + (index * 1200))
        timers.push(timer)
      })
      return () => timers.forEach(t => clearTimeout(t))
    }
  }, [hasJoined])

  useEffect(() => {
    if (hasJoined && !showHarvest) {
      const timer = setTimeout(() => {
        setShowHarvest(true)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [hasJoined, showHarvest])

  if (!mounted) {
    return null
  }

  if (!isAssigned) {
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
                We're sensing the room and forming conversation groups...
              </h1>
              <p className="text-muted-foreground">
                You're checked in. Your pod will appear shortly.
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

  const displayName = avatarName || participantName || "You"
  const currentUserParticipant: Participant = {
    id: "current",
    name: displayName,
    initials: displayName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase(),
    intention: "Your intention for this session.",
    role: "Participant",
    needs: ["Connections", "New perspectives"],
    offers: ["Fresh ideas", "Collaboration"],
    isPresent: hasJoined
  }

  const allParticipants = [currentUserParticipant, ...participants]

  const handleSubmitHarvest = () => {
    if (harvestText.trim()) {
      onContinue(harvestText.trim(), podRating)
    }
  }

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
          <ProgressIndicator currentStep={7} totalSteps={11} />
        </div>
      </div>

      <Card className="flex-1 border-0 shadow-sm">
        <CardContent className="flex h-full flex-col p-6">
          <div className="flex-1">
            {/* Pod Number and Title */}
            <div className="mb-4 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                You're in Pod 4
              </h1>
            </div>

            {/* Pod Theme and Location */}
            <div className="mb-4 rounded-xl border border-border bg-muted/30 p-4">
              <h2 className="mb-1 text-base font-semibold text-foreground">
                Regenerative Systems
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Exploring how local economies can support community resilience and ecological regeneration
              </p>
              <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Table 4 - Near the garden entrance</span>
              </div>
            </div>

            {/* Conversation Starter */}
            <div className="mb-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
              <div className="mb-2 flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Conversation Starter</h3>
              </div>
              <ul className="space-y-2">
                {conversationStarters.map((starter, index) => (
                  <li key={index} className="text-sm leading-relaxed text-muted-foreground">
                    {starter}
                  </li>
                ))}
              </ul>
            </div>

            {/* Participants in Your Pod */}
            <div className="mb-4">
              <h3 className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                Participants in Your Pod
              </h3>
              <div className="divide-y divide-border rounded-xl border border-border bg-card">
                {allParticipants.map((participant, index) => (
                  <button
                    key={participant.id}
                    onClick={() => setSelectedParticipant(participant)}
                    className="flex w-full items-center gap-3 p-3 text-left transition-colors hover:bg-muted/50 first:rounded-t-xl last:rounded-b-xl"
                  >
                    <div className="relative">
                      <Avatar className="h-10 w-10 border border-border">
                        <AvatarFallback className="bg-primary/10 text-sm font-medium text-primary">
                          {participant.initials}
                        </AvatarFallback>
                      </Avatar>
                      {/* Presence indicator */}
                      {participant.isPresent && (
                        <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-card bg-green-500">
                          <span className="sr-only">Present</span>
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {participant.name}
                        {index === 0 && <span className="ml-2 text-xs text-muted-foreground">(You)</span>}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Join Pod Button */}
            <Button 
              onClick={() => setHasJoined(!hasJoined)}
              className={`w-full py-6 text-base font-medium transition-all ${
                hasJoined 
                  ? "bg-primary/90" 
                  : ""
              }`}
              size="lg"
            >
              {hasJoined ? (
                <span className="flex items-center gap-2">
                  <Check className="h-5 w-5" />
                  You are present
                </span>
              ) : (
                "Join Pod"
              )}
            </Button>

            {/* Harvest Input - appears after 5 seconds of joining */}
            {showHarvest && (
              <div className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="rounded-xl border border-border bg-card p-4">
                  <h3 className="mb-3 text-base font-semibold text-foreground">
                    Share Your Harvest
                  </h3>
                  <p className="mb-3 text-sm text-muted-foreground">
                    What insights or reflections emerged from your conversation?
                  </p>
                  <div className="relative mb-3">
                    <Textarea
                      value={harvestText}
                      onChange={(e) => setHarvestText(e.target.value)}
                      placeholder="Share what resonated, surprised you, or feels important to remember..."
                      className="min-h-[100px] resize-none rounded-xl border-border bg-background p-4 pr-14 text-base leading-relaxed placeholder:text-muted-foreground/60 focus-visible:ring-primary"
                    />
                    <div className="absolute bottom-3 right-3">
                      <VoiceInputButton
                        isRecording={isRecording}
                        isSupported={isSupported}
                        onClick={toggleRecording}
                      />
                    </div>
                  </div>
                  <RecordingIndicator isRecording={isRecording} />

                  {/* Pod Experience Rating */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="mb-3 text-sm font-medium text-foreground">
                      Rate your pod experience
                    </p>
                    <div className="flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setPodRating(star)}
                          onMouseEnter={() => setHoveredRating(star)}
                          onMouseLeave={() => setHoveredRating(0)}
                          className="p-1 transition-transform hover:scale-110"
                          aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                        >
                          <Star
                            className={`h-8 w-8 transition-colors ${
                              star <= (hoveredRating || podRating)
                                ? "fill-amber-400 text-amber-400"
                                : "fill-muted text-muted"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    onClick={handleSubmitHarvest}
                    disabled={!harvestText.trim()}
                    className="mt-4 w-full py-5 text-base font-medium"
                    size="lg"
                  >
                    Submit
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Branding at bottom of screen */}
      <p className="mt-auto py-6 text-center text-sm text-muted-foreground">
        Powered by WeField
      </p>

      {/* Participant Modal */}
      {selectedParticipant && (
        <div 
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40"
          onClick={() => setSelectedParticipant(null)}
        >
          <div 
            className="w-full max-w-md animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="rounded-b-none rounded-t-2xl border-0 shadow-xl">
              <CardContent className="p-5">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-12 w-12 border border-border">
                        <AvatarFallback className="bg-primary/10 text-base font-medium text-primary">
                          {selectedParticipant.initials}
                        </AvatarFallback>
                      </Avatar>
                      {selectedParticipant.isPresent && (
                        <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-card bg-green-500" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{selectedParticipant.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedParticipant.role}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedParticipant(null)}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    aria-label="Close"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Intention
                    </p>
                    <p className="text-sm leading-relaxed text-foreground">
                      {selectedParticipant.intention}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Needs
                    </p>
                    <p className="text-sm leading-relaxed text-foreground">
                      {selectedParticipant.needs.join(", ")}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Offers
                    </p>
                    <p className="text-sm leading-relaxed text-foreground">
                      {selectedParticipant.offers.join(", ")}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
