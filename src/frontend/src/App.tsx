import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import type { Voter } from "./backend.d";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { StepProgress } from "./components/StepProgress";
import { TricolorBar } from "./components/TricolorBar";
import { EpicValidationPage } from "./pages/EpicValidationPage";
import { PhotoVerificationPage } from "./pages/PhotoVerificationPage";
import { ResultsPage } from "./pages/ResultsPage";
import { ThankYouPage } from "./pages/ThankYouPage";
import { VotingPage } from "./pages/VotingPage";

type AppStep = "epic" | "photo" | "voting" | "thankyou" | "results";

const queryClient = new QueryClient();

function AppContent() {
  const [step, setStep] = useState<AppStep>("epic");
  const [voter, setVoter] = useState<Voter | null>(null);

  function handleEpicValidated(v: Voter) {
    setVoter(v);
    setStep("photo");
  }

  function handlePhotoVerified() {
    setStep("voting");
  }

  function handleVoteSuccess() {
    setStep("thankyou");
  }

  function handleReset() {
    setVoter(null);
    setStep("epic");
  }

  const stepNum =
    step === "epic"
      ? 1
      : step === "photo"
        ? 2
        : step === "voting"
          ? 3
          : step === "thankyou"
            ? 4
            : 1;
  const showProgress = step !== "results";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TricolorBar />
      <SiteHeader onShowResults={() => setStep("results")} />
      {showProgress && <StepProgress currentStep={stepNum} />}

      <main className="flex-1">
        {step === "epic" && (
          <EpicValidationPage onProceed={handleEpicValidated} />
        )}
        {step === "photo" && voter && (
          <PhotoVerificationPage
            voter={voter}
            onProceed={handlePhotoVerified}
            onBack={() => setStep("epic")}
          />
        )}
        {step === "voting" && voter && (
          <VotingPage voter={voter} onSuccess={handleVoteSuccess} />
        )}
        {step === "thankyou" && voter && (
          <ThankYouPage voter={voter} onReset={handleReset} />
        )}
        {step === "results" && <ResultsPage onBack={handleReset} />}
      </main>

      <SiteFooter />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
