import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LandingAnimationProps {
  onComplete: () => void;
}

export default function LandingAnimation({ onComplete }: LandingAnimationProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1500),  // Show hero
      setTimeout(() => setStep(2), 3000),  // Show feature cards
      setTimeout(() => setStep(3), 4500),  // Show drag & drop
      setTimeout(() => setStep(4), 6000),  // Show scanning overlay
      setTimeout(() => setStep(5), 7500),  // Show suspicious regions
      setTimeout(() => setStep(6), 9000),  // Show result summary
      setTimeout(() => onComplete(), 10500) // Complete
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#F5F5F7] via-white to-[#F5F5F7] z-50 overflow-hidden">
      <AnimatePresence mode="wait">
        {/* Step 0-1: Hero Section */}
        {step <= 1 && (
          <motion.div
            key="hero"
            className="absolute inset-0 flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8 }}
          >
            {/* Top Navigation */}
            <motion.div 
              className="absolute top-0 left-0 right-0 h-16 flex items-center justify-between px-8"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-8">
                <h1 className="text-xl font-bold text-black">MedVerify®</h1>
                <nav className="flex gap-6 text-sm text-gray-500">
                  <button className="hover:text-black transition-colors">Status</button>
                  <button className="hover:text-black transition-colors">Profile</button>
                  <button className="hover:text-black transition-colors">Account</button>
                </nav>
              </div>
              <motion.button
                className="px-6 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Launch Scan
              </motion.button>
            </motion.div>

            {/* Hero Text */}
            <div className="text-center">
              <motion.h1
                className="text-6xl font-bold text-black mb-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                MedVerify AI
              </motion.h1>
              <motion.p
                className="text-4xl font-light text-gray-400"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                Advanced Medical Security
              </motion.p>
            </div>
          </motion.div>
        )}

        {/* Step 2: Feature Cards */}
        {step === 2 && (
          <motion.div
            key="features"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-3 gap-8 max-w-5xl px-8">
              {[
                { icon: "📄", title: "Analyze Docs", subtitle: "Dashboard" },
                { icon: "⚡", title: "AI Scanning", subtitle: "Forensics" },
                { icon: "⚠️", title: "DeepFake Alerts", subtitle: "Detection" }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white/80 backdrop-blur-xl rounded-3xl p-12 shadow-lg border border-gray-200"
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.15 }}
                >
                  <div className="text-6xl mb-8 flex items-center justify-center h-32">
                    {feature.icon === "📄" && (
                      <div className="w-20 h-20 bg-gray-200 rounded-2xl"></div>
                    )}
                    {feature.icon === "⚡" && (
                      <div className="w-20 h-20 bg-gray-200 rounded-full"></div>
                    )}
                    {feature.icon === "⚠️" && (
                      <div className="w-20 h-20 bg-gray-200 rounded-2xl rotate-45"></div>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mb-2 text-center">{feature.subtitle}</p>
                  <h3 className="text-xl font-bold text-black text-center">{feature.title}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Drag & Drop */}
        {step === 3 && (
          <motion.div
            key="dragdrop"
            className="absolute inset-0 flex items-center justify-center p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-full max-w-4xl">
              <motion.div
                className="bg-white/80 backdrop-blur-xl rounded-3xl p-16 shadow-lg border border-gray-200 relative overflow-hidden"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
              >
                {/* Animated Icons */}
                <div className="flex items-center justify-center gap-8 mb-12">
                  <motion.div
                    className="w-16 h-16 bg-gray-200 rounded-2xl"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  ></motion.div>
                  <motion.div
                    className="w-16 h-16 bg-gray-200 rounded-full"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  ></motion.div>
                  <motion.div
                    className="w-16 h-16 bg-gray-200 rounded-2xl rotate-45"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  ></motion.div>
                </div>

                <h3 className="text-2xl font-bold text-black mb-2 text-center">
                  AI-powered Drag & Drop
                </h3>
                <p className="text-gray-500 text-center">
                  Drop medical documents or videos to start<br />
                  analysis. Supports PDF, PNG, JPG, MP4
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Step 4: Live Scan Overlay */}
        {step === 4 && (
          <motion.div
            key="scanning"
            className="absolute inset-0 flex items-center justify-center p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-full max-w-4xl">
              <motion.div
                className="bg-white/80 backdrop-blur-xl rounded-3xl p-16 shadow-lg border border-gray-200 relative overflow-hidden"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
              >
                {/* Scanning Animation */}
                <div className="relative h-64 flex items-center justify-center mb-8">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
                    animate={{ x: [-400, 400] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="flex items-center justify-center gap-8">
                    <div className="w-16 h-16 bg-gray-200 rounded-2xl"></div>
                    <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                    <div className="w-16 h-16 bg-gray-200 rounded-2xl rotate-45"></div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-black mb-4 text-center">
                  Live Scan Overlay
                </h3>
                <p className="text-gray-500 text-center mb-6">
                  Scanning File... Steps: Metadata Analysis, Visual<br />
                  Forensics, Deep Learning Scan, Healthcare
                </p>

                {/* Progress Steps */}
                <div className="flex justify-center gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-blue-500"
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.3, duration: 0.3 }}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Step 5: Suspicious Region Viewer */}
        {step === 5 && (
          <motion.div
            key="regions"
            className="absolute inset-0 flex items-center justify-center p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-full max-w-4xl">
              <motion.div
                className="bg-white/80 backdrop-blur-xl rounded-3xl p-16 shadow-lg border border-gray-200 relative overflow-hidden"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
              >
                <div className="relative h-64 flex items-center justify-center mb-8">
                  {/* Glowing boxes */}
                  <div className="relative flex items-center justify-center gap-8">
                    <motion.div
                      className="w-16 h-16 bg-gray-200 rounded-2xl border-2 border-yellow-400 shadow-lg shadow-yellow-400/50"
                      animate={{ boxShadow: ["0 0 20px rgba(250, 204, 21, 0.5)", "0 0 40px rgba(250, 204, 21, 0.8)", "0 0 20px rgba(250, 204, 21, 0.5)"] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    ></motion.div>
                    <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                    <motion.div
                      className="w-16 h-16 bg-gray-200 rounded-2xl rotate-45 border-2 border-red-400 shadow-lg shadow-red-400/50"
                      animate={{ boxShadow: ["0 0 20px rgba(239, 68, 68, 0.5)", "0 0 40px rgba(239, 68, 68, 0.8)", "0 0 20px rgba(239, 68, 68, 0.5)"] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    ></motion.div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-black mb-2 text-center">
                  Suspicious Region Viewer
                </h3>
                <p className="text-gray-500 text-center">
                  View scanned files with AI-detected<br />
                  highlights: glowing outlines on anomalies.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Step 6: Result Summary */}
        {step === 6 && (
          <motion.div
            key="result"
            className="absolute inset-0 flex items-center justify-center p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-full max-w-4xl">
              <motion.div
                className="bg-white/80 backdrop-blur-xl rounded-3xl p-16 shadow-lg border border-gray-200 relative overflow-hidden"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
              >
                <div className="relative h-64 flex items-center justify-center mb-8">
                  {/* Circular Score */}
                  <motion.div
                    className="relative w-48 h-48"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                  >
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="#E5E7EB"
                        strokeWidth="8"
                        fill="none"
                      />
                      <motion.circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="#3B82F6"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDasharray: "0 552" }}
                        animate={{ strokeDasharray: "453 552" }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <motion.span
                        className="text-5xl font-bold text-black"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                      >
                        82%
                      </motion.span>
                      <span className="text-sm text-gray-500">Authentic</span>
                    </div>
                  </motion.div>
                </div>

                <h3 className="text-2xl font-bold text-black mb-2 text-center">
                  Result Summary & Risk
                </h3>
                <p className="text-gray-500 text-center">
                  Circular Auth Score: 82% Authentic. Risk<br />
                  badge: Medium Risk Detected. Animated<br />
                  ring uses electric blue/yellow based on<br />
                  risk. Smooth, glassy interface elements.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
