import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  IdCard,
  Loader2,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { Voter } from "../backend.d";
import { CardWithTricolor } from "../components/CardWithTricolor";
import { useActor } from "../hooks/useActor";
import { voterPhotos } from "../voterPhotos";

interface EpicValidationPageProps {
  onProceed: (voter: Voter) => void;
}

const requirements = [
  { icon: "🪪", text: "Your Voter ID (EPIC Card) issued by ECI" },
  { icon: "📸", text: "Clear photo for facial verification" },
  { icon: "💡", text: "Good lighting for live photo capture" },
  { icon: "🔒", text: "Secure & private environment" },
  { icon: "📱", text: "Device with working camera" },
];

export function EpicValidationPage({ onProceed }: EpicValidationPageProps) {
  const { actor } = useActor();
  const [epicNumber, setEpicNumber] = useState("");
  const [voter, setVoter] = useState<Voter | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleValidate() {
    if (!epicNumber.trim()) return;
    setLoading(true);
    setError(null);
    setVoter(null);
    try {
      if (!actor) throw new Error("Not connected to backend");
      const result = await actor.getVoterByEpicNumber(
        epicNumber.trim().toUpperCase(),
      );
      if (!result || !result.epicNumber) {
        setError(
          "No voter found with this EPIC number. Please check and try again.",
        );
      } else {
        setVoter(result);
      }
    } catch {
      setError("Invalid EPIC number or voter not found.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="animate-fade-in">
      <section className="relative bg-gradient-to-br from-white to-background py-12 px-4 overflow-hidden border-b border-border">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-saffron/10 text-saffron px-3 py-1 rounded-full text-xs font-semibold mb-4">
              <span>🗽️</span> Official Voter Portal
            </div>
            <h1 className="text-4xl font-bold text-navy leading-tight mb-3">
              Secure Your Vote,
              <br />
              <span className="text-saffron">Shape</span> Our Future.
            </h1>
            <p className="text-muted-foreground text-lg">
              Welcome to the Secure Online Voting Portal (ECI).
            </p>
          </div>
        </div>
        <div className="ashoka-watermark select-none hidden lg:block">☸</div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold text-navy mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-sm font-bold">
            1
          </span>
          Step 1: Validate Your EPIC Card
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CardWithTricolor>
              <h3 className="font-semibold text-navy text-lg mb-1">
                Enter Your EPIC Number
              </h3>
              <p className="text-muted-foreground text-sm mb-6">
                Your EPIC (Electoral Photo Identity Card) number is printed on
                your voter ID card.
              </p>
              <div className="space-y-4">
                <div>
                  <Label
                    htmlFor="epic-input"
                    className="text-sm font-medium mb-1.5 block"
                  >
                    EPIC Number
                  </Label>
                  <div className="flex gap-3">
                    <Input
                      id="epic-input"
                      placeholder="e.g. XCX10001"
                      value={epicNumber}
                      onChange={(e) =>
                        setEpicNumber(e.target.value.toUpperCase())
                      }
                      onKeyDown={(e) => e.key === "Enter" && handleValidate()}
                      className="font-mono uppercase tracking-wider text-lg flex-1"
                      maxLength={10}
                      data-ocid="epic.input"
                    />
                    <Button
                      onClick={handleValidate}
                      disabled={loading || !epicNumber.trim()}
                      className="btn-gradient px-6 font-semibold"
                      data-ocid="epic.submit_button"
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        "Validate"
                      )}
                    </Button>
                  </div>
                </div>
                {error && (
                  <div
                    className="flex items-start gap-3 bg-destructive/10 text-destructive rounded-lg p-4"
                    data-ocid="epic.error_state"
                  >
                    <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                )}
                {loading && (
                  <div
                    className="flex items-center gap-3 text-muted-foreground py-4"
                    data-ocid="epic.loading_state"
                  >
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span className="text-sm">
                      Validating your EPIC number...
                    </span>
                  </div>
                )}
                {voter && (
                  <div
                    className="animate-scale-in"
                    data-ocid="epic.success_state"
                  >
                    <div className="flex items-center gap-2 text-green-india font-semibold mb-4">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Voter Found!</span>
                    </div>
                    <div className="bg-background rounded-xl p-5 border border-green-india/30">
                      <div className="flex gap-5 items-start">
                        <Avatar className="w-20 h-20 ring-2 ring-navy flex-shrink-0">
                          <AvatarImage
                            src={
                              voterPhotos[voter.epicNumber] || voter.photoUrl
                            }
                            alt={voter.name}
                          />
                          <AvatarFallback className="text-2xl bg-navy text-white">
                            {voter.name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              Name
                            </span>
                            <span className="font-bold text-foreground">
                              {voter.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              Father's Name
                            </span>
                            <span className="font-semibold text-foreground">
                              {voter.fatherName}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <IdCard className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              EPIC Number
                            </span>
                            <span className="font-mono font-bold text-navy">
                              {voter.epicNumber}
                            </span>
                          </div>
                        </div>
                      </div>
                      {voter.hasVoted ? (
                        <div className="mt-4 flex items-start gap-3 bg-destructive/10 text-destructive rounded-lg p-3">
                          <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                          <p className="text-sm font-medium">
                            This voter has already cast their vote. Duplicate
                            voting is not allowed.
                          </p>
                        </div>
                      ) : (
                        <Button
                          onClick={() => onProceed(voter)}
                          className="btn-gradient mt-4 w-full font-semibold py-5"
                          data-ocid="epic.proceed.button"
                        >
                          Proceed to Photo Verification
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardWithTricolor>
          </div>

          <div className="lg:col-span-1">
            <CardWithTricolor>
              <h3 className="font-semibold text-navy mb-4">📋 Requirements</h3>
              <ul className="space-y-3 text-sm">
                {requirements.map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-muted-foreground leading-relaxed">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-3 bg-saffron/10 rounded-lg border border-saffron/20">
                <p className="text-xs text-saffron font-semibold">
                  🔐 Your data is encrypted and secure. This portal uses
                  end-to-end verification.
                </p>
              </div>
            </CardWithTricolor>
          </div>
        </div>
      </section>
    </div>
  );
}
