import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Loader2, Lock, Trophy } from "lucide-react";
import { useState } from "react";
import { CardWithTricolor } from "../components/CardWithTricolor";
import { useGetAllCandidates } from "../hooks/useQueries";

interface ResultsPageProps {
  onBack: () => void;
}

const PASSCODE = "ADMIN2026";

export function ResultsPage({ onBack }: ResultsPageProps) {
  const [passcode, setPasscode] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState(false);
  const { data: candidates, isLoading } = useGetAllCandidates();

  function handleLogin() {
    if (passcode === PASSCODE) {
      setAuthenticated(true);
      setError(false);
    } else {
      setError(true);
    }
  }

  const totalVotes =
    candidates?.reduce((sum, c) => sum + Number(c.voteCount), 0) ?? 0;
  const maxVotes = candidates
    ? Math.max(...candidates.map((c) => Number(c.voteCount)), 1)
    : 1;

  return (
    <div className="animate-fade-in">
      <section className="max-w-4xl mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-muted-foreground"
          data-ocid="results.back.button"
        >
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
        </Button>

        {!authenticated ? (
          <div className="max-w-sm mx-auto">
            <CardWithTricolor>
              <div className="text-center mb-6">
                <Lock className="h-10 w-10 text-navy mx-auto mb-3" />
                <h2 className="text-xl font-bold text-navy">
                  Admin Access Required
                </h2>
                <p className="text-muted-foreground text-sm mt-1">
                  Enter the admin passcode to view election results.
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <Label
                    htmlFor="passcode"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Passcode
                  </Label>
                  <Input
                    id="passcode"
                    type="password"
                    placeholder="Enter passcode"
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      setError(false);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    className="text-center tracking-widest"
                    data-ocid="results.passcode.input"
                  />
                </div>
                {error && (
                  <p
                    className="text-destructive text-sm text-center"
                    data-ocid="results.error_state"
                  >
                    Incorrect passcode. Try again.
                  </p>
                )}
                <Button
                  onClick={handleLogin}
                  className="btn-gradient w-full font-semibold"
                  data-ocid="results.login.button"
                >
                  Unlock Results
                </Button>
              </div>
            </CardWithTricolor>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="h-7 w-7 text-saffron" />
              <div>
                <h2 className="text-2xl font-bold text-navy">
                  Election Results
                </h2>
                <p className="text-muted-foreground text-sm">
                  Total votes cast:{" "}
                  <span className="font-bold text-foreground">
                    {totalVotes}
                  </span>
                </p>
              </div>
            </div>

            {isLoading ? (
              <div
                className="flex justify-center py-12"
                data-ocid="results.loading_state"
              >
                <Loader2 className="h-8 w-8 animate-spin text-navy" />
              </div>
            ) : (
              <div className="space-y-4">
                {(candidates ?? [])
                  .slice()
                  .sort((a, b) => Number(b.voteCount) - Number(a.voteCount))
                  .map((candidate, idx) => {
                    const votes = Number(candidate.voteCount);
                    const pct =
                      totalVotes > 0
                        ? Math.round((votes / totalVotes) * 100)
                        : 0;
                    const barWidth =
                      totalVotes > 0 ? (votes / maxVotes) * 100 : 0;
                    const isLeader = idx === 0 && votes > 0;
                    return (
                      <div
                        key={String(candidate.id)}
                        className={`bg-card rounded-xl overflow-hidden shadow-card ${
                          isLeader
                            ? "ring-2 ring-saffron"
                            : "ring-1 ring-border"
                        }`}
                        data-ocid={`results.candidate.item.${idx + 1}`}
                      >
                        <div className="card-tricolor-top" />
                        <div className="p-5">
                          <div className="flex items-center gap-4">
                            <span className="text-3xl">
                              {candidate.partySymbol}
                            </span>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <div>
                                  <span className="font-bold text-foreground">
                                    {candidate.name}
                                  </span>
                                  {isLeader && (
                                    <span className="ml-2 bg-saffron/20 text-saffron text-xs px-2 py-0.5 rounded-full font-semibold">
                                      Leading 🏆
                                    </span>
                                  )}
                                  <div className="text-muted-foreground text-sm">
                                    {candidate.partyName}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-bold text-xl text-navy">
                                    {votes}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {pct}%
                                  </div>
                                </div>
                              </div>
                              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-700"
                                  style={{
                                    width: `${barWidth}%`,
                                    background:
                                      "linear-gradient(to right, #1E3A8A, #1F8A2B)",
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
