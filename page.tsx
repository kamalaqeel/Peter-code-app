"use client"

import { useState } from "react"
import { WelcomeScreen } from "@/components/screens/welcome-screen"
import { IntentionScreen } from "@/components/screens/intention-screen"
import { RoleScreen } from "@/components/screens/role-screen"
import { NeedsScreen } from "@/components/screens/needs-screen"
import { OffersScreen } from "@/components/screens/offers-screen"
import { ConsentScreen } from "@/components/screens/consent-screen"
import { IdentityScreen } from "@/components/screens/identity-screen"
import { WaitingScreen } from "@/components/screens/waiting-screen"
import { HarvestProcessingScreen } from "@/components/screens/harvest-processing-screen"
import { GroupHarvestScreen } from "@/components/screens/group-harvest-screen"
import { SessionHarvestScreen } from "@/components/screens/session-harvest-screen"
import { FeedbackScreen } from "@/components/screens/feedback-screen"

export interface ParticipantData {
  intention: string
  role: string
  roleContext: string
  needs: string[]
  needsContext: string
  offers: string[]
  offersContext: string
  consentToMatch: boolean
  visibility: "public" | "anonymous"
  avatarName: string
  fullName: string
  email: string
  harvest: string
  podRating: number
}

export default function ParticipantFlow() {
  const [currentStep, setCurrentStep] = useState(0)
  const [data, setData] = useState<ParticipantData>({
    intention: "",
    role: "",
    roleContext: "",
    needs: [],
    needsContext: "",
    offers: [],
    offersContext: "",
    consentToMatch: false,
    visibility: "public",
    avatarName: "",
    fullName: "",
    email: "",
    harvest: "",
    podRating: 0,
  })

  const updateData = (updates: Partial<ParticipantData>) => {
    setData((prev) => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 11))
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  const screens = [
    <WelcomeScreen key="welcome" onContinue={nextStep} />,
    <IntentionScreen
      key="intention"
      value={data.intention}
      onChange={(intention) => updateData({ intention })}
      onContinue={nextStep}
      onBack={prevStep}
    />,
    <RoleScreen
      key="role"
      role={data.role}
      roleContext={data.roleContext}
      onRoleChange={(role) => updateData({ role })}
      onContextChange={(roleContext) => updateData({ roleContext })}
      onContinue={nextStep}
      onBack={prevStep}
    />,
    <NeedsScreen
      key="needs"
      selected={data.needs}
      context={data.needsContext}
      onSelectionChange={(needs) => updateData({ needs })}
      onContextChange={(needsContext) => updateData({ needsContext })}
      onContinue={nextStep}
      onBack={prevStep}
    />,
    <OffersScreen
      key="offers"
      selected={data.offers}
      context={data.offersContext}
      onSelectionChange={(offers) => updateData({ offers })}
      onContextChange={(offersContext) => updateData({ offersContext })}
      onContinue={nextStep}
      onBack={prevStep}
    />,
    <ConsentScreen
      key="consent"
      consentToMatch={data.consentToMatch}
      visibility={data.visibility}
      avatarName={data.avatarName}
      onConsentChange={(consentToMatch) => updateData({ consentToMatch })}
      onVisibilityChange={(visibility) => updateData({ visibility })}
      onAvatarNameChange={(avatarName) => updateData({ avatarName })}
      onContinue={nextStep}
      onBack={prevStep}
    />,
    <IdentityScreen
      key="identity"
      fullName={data.fullName}
      email={data.email}
      onNameChange={(fullName) => updateData({ fullName })}
      onEmailChange={(email) => updateData({ email })}
      onContinue={nextStep}
      onBack={prevStep}
    />,
    <WaitingScreen 
      key="waiting" 
      participantName={data.fullName} 
      avatarName={data.visibility === "anonymous" ? data.avatarName : undefined}
      onContinue={(harvest, podRating) => {
        updateData({ harvest, podRating })
        nextStep()
      }}
      onBack={prevStep}
    />,
    <HarvestProcessingScreen
      key="harvest-processing"
      onComplete={nextStep}
    />,
    <GroupHarvestScreen
      key="group-harvest"
      onContinue={nextStep}
      onBack={prevStep}
    />,
    <SessionHarvestScreen
      key="session-harvest"
      onContinue={nextStep}
      onBack={prevStep}
    />,
    <FeedbackScreen
      key="feedback"
      onBack={prevStep}
    />,
  ]

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-md px-4 py-6">
        {screens[currentStep]}
      </div>
    </main>
  )
}
