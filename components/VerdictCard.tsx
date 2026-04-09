"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export type VerdictStatus = "SCAM" | "LIKELY SCAM" | "SUSPICIOUS" | "SAFE";

export interface VerdictResult {
  verdict: VerdictStatus;
  confidence: number;
  red_flags: string[];
  explanation: string;
  advice: string;
}

interface VerdictCardProps {
  result: VerdictResult;
}

export function VerdictCard({ result }: VerdictCardProps) {
  const isSafe = result.verdict === "SAFE";
  const isSus = result.verdict === "SUSPICIOUS" || result.verdict === "LIKELY SCAM";
  const isScam = result.verdict === "SCAM";

  const getColors = () => {
    if (isSafe) return "bg-verdict-safe/10 border-verdict-safe/20 text-verdict-safe";
    if (isSus) return "bg-verdict-sus/10 border-verdict-sus/20 text-verdict-sus";
    if (isScam) return "bg-verdict-scam/10 border-verdict-scam/20 text-verdict-scam";
    return "bg-zinc-500/10 border-zinc-500/20 text-zinc-500";
  };

  const IconVariant = isSafe ? CheckCircle : isSus ? AlertTriangle : ShieldAlert;

  const getProgressColor = () => {
    if (isSafe) return "bg-verdict-safe";
    if (isSus) return "bg-verdict-sus";
    if (isScam) return "bg-verdict-scam";
    return "bg-zinc-500";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xl border border-zinc-200 dark:border-zinc-800"
    >
      {/* Header Banner */}
      <div className={cn("px-6 py-8 border-b text-center flex flex-col items-center gap-3", getColors())}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <IconVariant className="w-16 h-16" strokeWidth={2} />
        </motion.div>
        <h2 className="text-3xl font-bold tracking-tight uppercase">
          {result.verdict}
        </h2>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        {/* Confidence Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-end">
            <span className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Confidence Score
            </span>
            <span className="text-2xl font-bold dark:text-white">
              {result.confidence}%
            </span>
          </div>
          <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className={cn("h-full rounded-full", getProgressColor())}
              initial={{ width: 0 }}
              animate={{ width: `${result.confidence}%` }}
              transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Highlighted Advice Box */}
        <div className="bg-brand-blue/10 border border-brand-blue/20 rounded-xl p-5 flex items-start gap-4">
          <div className="bg-brand-blue/20 p-2 rounded-full mt-0.5">
            <Info className="w-5 h-5 text-brand-blue" />
          </div>
          <div>
            <h3 className="text-brand-blue font-semibold mb-1">What you should do</h3>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {result.advice}
            </p>
          </div>
        </div>

        {/* Explanation */}
        <div>
          <h3 className="text-lg font-semibold mb-3 dark:text-white">Analysis</h3>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {result.explanation}
          </p>
        </div>

        {/* Red Flags List */}
        {result.red_flags && result.red_flags.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-4">
              Detected Red Flags
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {result.red_flags.map((flag, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="flex items-center gap-3 bg-red-500/5 border border-red-500/10 text-red-600 dark:text-red-400 p-3 rounded-lg"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span className="text-sm font-medium leading-tight">{flag}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}
