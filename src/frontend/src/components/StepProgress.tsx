interface StepProgressProps {
  currentStep: number; // 1-4
}

const steps = [
  { num: 1, label: "Validation" },
  { num: 2, label: "Verification" },
  { num: 3, label: "Vote" },
  { num: 4, label: "Complete" },
];

export function StepProgress({ currentStep }: StepProgressProps) {
  return (
    <div className="bg-white border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center gap-2 justify-center">
          {steps.map((step, idx) => (
            <div key={step.num} className="flex items-center gap-2">
              <div
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                  step.num === currentStep
                    ? "bg-navy text-white shadow-sm"
                    : step.num < currentStep
                      ? "bg-green-india text-white"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold
                  border border-current"
                >
                  {step.num < currentStep ? "✓" : step.num}
                </span>
                <span className="hidden sm:inline">{step.label}</span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`h-0.5 w-8 rounded ${step.num < currentStep ? "bg-green-india" : "bg-muted"}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
