import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ChevronRight,
  XCircle,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { useState } from "react";
import type { Voter } from "../backend.d";
import { useCamera } from "../camera/useCamera";
import { CardWithTricolor } from "../components/CardWithTricolor";
import { voterPhotos } from "../voterPhotos";

interface PhotoVerificationPageProps {
  voter: Voter;
  onProceed: () => void;
  onBack: () => void;
}

type VerificationStatus = "idle" | "verifying" | "matched" | "failed";

export function PhotoVerificationPage({
  voter,
  onProceed,
  onBack,
}: PhotoVerificationPageProps) {
  const camera = useCamera({ facingMode: "user" });
  const {
    videoRef,
    canvasRef,
    startCamera,
    stopCamera,
    capturePhoto,
    isActive,
    isLoading,
    error,
  } = camera;
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<VerificationStatus>("idle");
  const [progress, setProgress] = useState(0);
  const startRef = useRef(startCamera);
  const stopRef = useRef(stopCamera);
  startRef.current = startCamera;
  stopRef.current = stopCamera;

  useEffect(() => {
    startRef.current();
    return () => {
      stopRef.current();
    };
  }, []);

  async function handleCapture() {
    const file = await capturePhoto();
    if (file) {
      const url = URL.createObjectURL(file);
      setCapturedUrl(url);
      setVerifyStatus("idle");
    }
  }

  function handleVerify() {
    setVerifyStatus("verifying");
    setProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p += 8;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(interval);
        setVerifyStatus("matched");
      }
    }, 120);
  }

  function handleRetake() {
    if (capturedUrl) URL.revokeObjectURL(capturedUrl);
    setCapturedUrl(null);
    setVerifyStatus("idle");
    setProgress(0);
    startCamera();
  }

  const voterPhotoSrc = voterPhotos[voter.epicNumber] || voter.photoUrl;

  return (
    <div className="animate-fade-in">
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h2 className="text-xl font-bold text-navy mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-sm font-bold">
            2
          </span>
          Step 2: Live Photo Verification
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CardWithTricolor>
            <h3 className="font-semibold text-navy mb-4">
              📁 Voter Record Photo
            </h3>
            <div className="flex flex-col items-center gap-4">
              <Avatar className="w-40 h-40 ring-4 ring-navy/20">
                <AvatarImage src={voterPhotoSrc} alt={voter.name} />
                <AvatarFallback className="text-5xl bg-navy text-white">
                  {voter.name[0]}
                </AvatarFallback>
              </Avatar>
              <div className="text-center">
                <div className="font-bold text-foreground text-lg">
                  {voter.name}
                </div>
                <div className="text-muted-foreground text-sm">
                  {voter.epicNumber}
                </div>
              </div>
              <div className="w-full p-3 bg-saffron/10 rounded-lg border border-saffron/20 text-center">
                <p className="text-xs text-saffron font-semibold">
                  🟡 Demo Mode: Face verification simulated
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  In production, real facial biometrics would be compared.
                </p>
              </div>
            </div>
          </CardWithTricolor>

          <CardWithTricolor>
            <h3 className="font-semibold text-navy mb-4">📷 Live Camera</h3>
            {!capturedUrl ? (
              <div className="space-y-4">
                <div
                  className="relative bg-muted rounded-xl overflow-hidden"
                  style={{ aspectRatio: "4/3", minHeight: "240px" }}
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  {!isActive && !isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted">
                      <Camera className="h-12 w-12 text-muted-foreground" />
                    </div>
                  )}
                  {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted">
                      <div className="text-center">
                        <Camera className="h-10 w-10 text-muted-foreground mx-auto mb-2 animate-pulse" />
                        <p className="text-sm text-muted-foreground">
                          Starting camera...
                        </p>
                      </div>
                    </div>
                  )}
                  {isActive && (
                    <div className="absolute inset-0 border-4 border-navy/30 rounded-xl pointer-events-none">
                      <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        LIVE
                      </div>
                    </div>
                  )}
                </div>
                <canvas ref={canvasRef} className="hidden" />
                {error && (
                  <div
                    className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 rounded-lg p-3"
                    data-ocid="photo.error_state"
                  >
                    <AlertCircle className="h-4 w-4" />
                    {error.message}
                  </div>
                )}
                <Button
                  onClick={handleCapture}
                  disabled={!isActive || isLoading}
                  className="btn-gradient w-full py-5 font-semibold text-base"
                  data-ocid="photo.take_photo.button"
                >
                  <Camera className="h-5 w-5 mr-2" />
                  Take Photo
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div
                  className="relative bg-muted rounded-xl overflow-hidden"
                  style={{ aspectRatio: "4/3", minHeight: "240px" }}
                >
                  <img
                    src={capturedUrl}
                    alt="Captured"
                    className="w-full h-full object-cover"
                  />
                  {verifyStatus === "matched" && (
                    <div className="absolute inset-0 border-4 border-green-india rounded-xl pointer-events-none" />
                  )}
                  {verifyStatus === "failed" && (
                    <div className="absolute inset-0 border-4 border-destructive rounded-xl pointer-events-none" />
                  )}
                </div>
                {verifyStatus === "verifying" && (
                  <div className="space-y-2" data-ocid="photo.loading_state">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground font-medium">
                        Analyzing facial features...
                      </span>
                      <span className="text-navy font-bold">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                )}
                {verifyStatus === "matched" && (
                  <div
                    className="flex items-center gap-3 bg-green-india/10 text-green-india rounded-lg p-4"
                    data-ocid="photo.success_state"
                  >
                    <CheckCircle2 className="h-6 w-6 flex-shrink-0" />
                    <div>
                      <p className="font-bold">Face Matched ✓</p>
                      <p className="text-xs opacity-80">
                        Identity verified successfully. You may proceed to vote.
                      </p>
                    </div>
                  </div>
                )}
                {verifyStatus === "failed" && (
                  <div
                    className="flex items-center gap-3 bg-destructive/10 text-destructive rounded-lg p-4"
                    data-ocid="photo.error_state"
                  >
                    <XCircle className="h-6 w-6 flex-shrink-0" />
                    <div>
                      <p className="font-bold">Face Not Matched ✗</p>
                      <p className="text-xs opacity-80">
                        Verification failed. Please try again.
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={handleRetake}
                    className="flex-1"
                    data-ocid="photo.retake.button"
                  >
                    Retake Photo
                  </Button>
                  {verifyStatus === "idle" && (
                    <Button
                      onClick={handleVerify}
                      className="btn-gradient flex-1 font-semibold"
                      data-ocid="photo.verify.button"
                    >
                      Verify Face
                    </Button>
                  )}
                </div>
                {verifyStatus === "matched" && (
                  <Button
                    onClick={onProceed}
                    className="btn-gradient w-full py-5 font-semibold text-base"
                    data-ocid="photo.proceed.button"
                  >
                    Proceed to Vote
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            )}
          </CardWithTricolor>
        </div>

        <div className="mt-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="text-muted-foreground"
            data-ocid="photo.back.button"
          >
            ← Back to EPIC Validation
          </Button>
        </div>
      </section>
    </div>
  );
}
