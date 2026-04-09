"use client";

import { useState, FormEvent } from "react";
import { Shield } from "lucide-react";
import { VerdictCard, type VerdictResult } from "@/components/VerdictCard";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerdictResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const presets = [
    {
      label: "Fake Job Offer",
      text: "URGENT HIRING!! Earn $500/day working from home online! No experience needed. \nPlease pay 1000 NGN registration fee to secure your laptop and equipment. Click this link: wa.me/+123456789",
    },
    {
      label: "Mobile Money Scam",
      text: "MTN Alert: Your account has been credited with 50,000 NGN. Please send 5,000 NGN to this number to unlock your funds immediately or your account will be suspended. Call 08012345678 to confirm.",
    },
    {
      label: "Impersonation",
      text: "Hi, this is your cousin John. My phone was stolen and I'm stranded at the bus park in Abuja. Please transfer 15,000 to my friend's Opay account immediately so I can come home. I'll explain later.",
    },
  ];

  const handleAnalyze = async (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze the message.");
      }

      setResult(data as VerdictResult);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0b1120] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-brand-blue/30 overflow-x-hidden">
      {/* Header Overlay Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10 h-full" />

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center px-4 py-16 md:py-24 max-w-4xl mx-auto w-full">
        {/* Header Hero */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-brand-blue/10 p-4 rounded-3xl shrink-0">
              <Shield className="w-12 h-12 text-brand-blue" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Scam<span className="text-brand-blue">Shield</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            Paste any suspicious message, email, or job offer here. Know the truth in seconds using advanced AI.
          </p>
        </motion.div>

        {/* Input Form */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-2xl mx-auto mb-16"
        >
          <form onSubmit={handleAnalyze} className="relative z-10 group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-brand-blue/30 to-purple-600/30 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-white dark:bg-zinc-900 rounded-xl shadow-lg ring-1 ring-zinc-200 dark:ring-zinc-800 overflow-hidden focus-within:ring-2 focus-within:ring-brand-blue transition-all">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste a suspicious SMS, job listing, or voice note transcript here..."
                rows={5}
                className="w-full bg-transparent px-5 py-4 focus:outline-none resize-none placeholder:text-zinc-400 dark:placeholder:text-zinc-600 text-lg leading-relaxed"
              />
              <div className="bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="text-zinc-500 dark:text-zinc-500 font-medium py-1">Try:</span>
                  {presets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setContent(preset.text)}
                      className="px-2 py-1 bg-zinc-200/50 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 rounded-md transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={loading || !content.trim()}
                  className="w-full sm:w-auto px-6 py-2.5 bg-brand-blue hover:bg-blue-600 disabled:bg-blue-900/50 disabled:text-blue-200 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Analyze Message"
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4"
              >
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-lg text-sm flex items-center gap-2">
                  <Shield className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Loader Overlay when analyzing but card not ready */}
        <AnimatePresence>
          {loading && !result && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-12"
            >
              <div className="inline-block relative w-16 h-16">
                <div className="absolute top-0 w-16 h-16 border-4 border-brand-blue/20 rounded-full"></div>
                <div className="absolute top-0 w-16 h-16 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
              </div>
              <h3 className="mt-6 text-xl font-medium text-zinc-600 dark:text-zinc-300">
                Cross-referencing fraud patterns...
              </h3>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {result && !loading && (
             <div className="w-full pb-12" id="verdict">
               <VerdictCard result={result} />
             </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
