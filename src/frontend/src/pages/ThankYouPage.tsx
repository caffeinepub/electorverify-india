import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import type { Voter } from "../backend.d";

interface ThankYouPageProps {
  voter: Voter;
  onReset: () => void;
}

export function ThankYouPage({ voter, onReset }: ThankYouPageProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-lg w-full text-center"
      >
        <div className="bg-card rounded-2xl shadow-card-hover overflow-hidden">
          <div className="card-tricolor-top" style={{ height: "6px" }} />
          <div className="p-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="text-8xl mb-4"
            >
              ☸
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl font-bold text-navy mb-2"
            >
              Thank You for Voting!
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-muted-foreground mb-2"
            >
              Dear{" "}
              <span className="font-bold text-foreground">{voter.name}</span>,
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-muted-foreground mb-8 leading-relaxed"
            >
              Your vote has been securely recorded. Democracy thrives when every
              citizen participates. Your voice matters in shaping the future of
              our nation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-3 justify-center text-2xl mb-8"
            >
              🇮🇳 🗳️ 🇮🇳
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-green-india/10 text-green-india px-4 py-2 rounded-full text-sm font-semibold mb-6">
                ✓ Vote Successfully Recorded
              </div>
              <div className="w-full">
                <Button
                  onClick={onReset}
                  variant="outline"
                  className="border-navy text-navy hover:bg-navy hover:text-white font-semibold px-8"
                  data-ocid="thankyou.done.button"
                >
                  Done
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
