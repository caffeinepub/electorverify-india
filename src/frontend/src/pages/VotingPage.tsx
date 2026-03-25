import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import type { Voter } from "../backend.d";
import { useCastVote, useGetAllCandidatesBasicInfo } from "../hooks/useQueries";

interface VotingPageProps {
  voter: Voter;
  onSuccess: () => void;
}

export function VotingPage({ voter, onSuccess }: VotingPageProps) {
  const { data: candidates, isLoading } = useGetAllCandidatesBasicInfo();
  const castVote = useCastVote();
  const [selectedId, setSelectedId] = useState<bigint | null>(null);

  async function handleSubmit() {
    if (!selectedId) return;
    const success = await castVote.mutateAsync({
      epicNumber: voter.epicNumber,
      candidateId: selectedId,
    });
    if (success) onSuccess();
  }

  return (
    <div className="animate-fade-in">
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold text-navy mb-2 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-sm font-bold">
            3
          </span>
          Step 3: Cast Your Vote
        </h2>
        <p className="text-muted-foreground mb-6 ml-10">
          Welcome,{" "}
          <span className="font-semibold text-foreground">{voter.name}</span>!
          Select your preferred candidate below.
        </p>

        {isLoading ? (
          <div
            className="flex items-center gap-3 py-12 justify-center"
            data-ocid="voting.loading_state"
          >
            <Loader2 className="h-6 w-6 animate-spin text-navy" />
            <span className="text-muted-foreground">Loading candidates...</span>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {(candidates ?? []).map((candidate, idx) => {
                const isSelected = selectedId === candidate.id;
                return (
                  <div
                    key={String(candidate.id)}
                    className={`bg-card rounded-xl overflow-hidden transition-all shadow-card hover:shadow-card-hover ${
                      isSelected
                        ? "ring-4 ring-navy scale-[1.02]"
                        : "ring-1 ring-border"
                    }`}
                    data-ocid={`voting.candidate.item.${idx + 1}`}
                  >
                    <div className="card-tricolor-top" />
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="font-bold text-foreground text-lg">
                            {candidate.name}
                          </div>
                          <div className="text-muted-foreground text-sm">
                            {candidate.partyName}
                          </div>
                        </div>
                        {isSelected && (
                          <CheckCircle2 className="h-6 w-6 text-navy flex-shrink-0" />
                        )}
                      </div>
                      <div className="text-5xl text-center py-4 bg-background rounded-lg">
                        {candidate.partySymbol}
                      </div>
                      <Button
                        type="button"
                        variant={isSelected ? "default" : "outline"}
                        className={`w-full mt-4 font-semibold ${isSelected ? "btn-gradient" : ""}`}
                        onClick={() => setSelectedId(candidate.id)}
                        data-ocid={`voting.vote.button.${idx + 1}`}
                      >
                        {isSelected ? "✓ Selected" : "Vote"}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="max-w-md mx-auto">
              {selectedId && (
                <div className="flex items-center gap-2 text-sm text-green-india font-semibold mb-3 justify-center">
                  <CheckCircle2 className="h-4 w-4" />
                  You selected:{" "}
                  {candidates?.find((c) => c.id === selectedId)?.name}
                </div>
              )}
              <Button
                onClick={handleSubmit}
                disabled={!selectedId || castVote.isPending}
                className="btn-gradient w-full py-6 text-lg font-bold"
                data-ocid="voting.submit_button"
              >
                {castVote.isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin mr-2" />{" "}
                    Submitting...
                  </>
                ) : (
                  "Submit Vote 🗽️"
                )}
              </Button>
              {castVote.isError && (
                <p
                  className="text-destructive text-sm mt-2 text-center"
                  data-ocid="voting.error_state"
                >
                  Failed to submit vote. Please try again.
                </p>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
