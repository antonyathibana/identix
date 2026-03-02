import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Loader2, ArrowRight, Mail, User, Phone, X } from "lucide-react";

const Scanner = ({ onScanComplete, onNavigateToResults }) => {
  const [input, setInput] = useState("");
  const [scanType, setScanType] = useState("email");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [recentSearches, setRecentSearches] = useState([
    "john.doe@email.com",
    "alex.thompson",
    "+1 555 123 4567"
  ]);

  const scanTypes = [
    { id: "email", label: "Email", icon: Mail },
    { id: "username", label: "Username", icon: User },
    { id: "phone", label: "Phone", icon: Phone },
  ];

  const handleScan = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add to recent searches
    if (!recentSearches.includes(input)) {
      setRecentSearches([input, ...recentSearches.slice(0, 4)]);
    }

    setLoading(true);
    setStatus("Initializing secure connection...");

    const steps = [
      "Querying public indices...",
      "Analyzing social vectors...",
      "Checking breach repositories...",
      "Compiling risk assessment..."
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setStatus(steps[stepIndex]);
        stepIndex++;
      } else {
        clearInterval(interval);
        setLoading(false);
        onScanComplete(input);
        // Navigate to results after a brief delay
        setTimeout(() => onNavigateToResults?.(), 500);
      }
    }, 1500);
  };

  const handleQuickScan = (value) => {
    setInput(value);
  };

  const clearRecent = () => {
    setRecentSearches([]);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!loading ? (
          <motion.div
            key="scanner-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Scan Type Selector */}
            <div className="flex justify-center">
              <div className="inline-flex bg-brand-card/50 backdrop-blur-sm p-1.5 rounded-xl border border-brand-border">
                {scanTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setScanType(type.id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        scanType === type.id
                          ? "bg-primary-500 text-white shadow-lg shadow-primary-500/25"
                          : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Scanner Input */}
            <div className="card p-2 gradient-border">
              <form onSubmit={handleScan} className="relative z-10">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                      {scanType === "email" && <Mail className="w-5 h-5" />}
                      {scanType === "username" && <User className="w-5 h-5" />}
                      {scanType === "phone" && <Phone className="w-5 h-5" />}
                    </div>
                    <input
                      type={scanType === "phone" ? "tel" : scanType === "email" ? "email" : "text"}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={
                        scanType === "email"
                          ? "Enter email address to scan..."
                          : scanType === "username"
                          ? "Enter username to scan..."
                          : "Enter phone number to scan..."
                      }
                      className="w-full bg-transparent border-0 text-white px-12 py-4 text-lg focus:outline-none placeholder:text-slate-500"
                    />
                    {input && (
                      <button
                        type="button"
                        onClick={() => setInput("")}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="btn-primary px-6"
                  >
                    <span className="hidden sm:inline">Scan</span>
                    <ArrowRight className="w-5 h-5 sm:ml-2" />
                  </button>
                </div>
              </form>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400 font-medium">Recent Searches</p>
                  <button
                    onClick={clearRecent}
                    className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickScan(search)}
                      className="px-3 py-1.5 rounded-lg bg-brand-card/50 border border-brand-border text-slate-300 text-sm hover:bg-brand-elevated hover:text-white hover:border-slate-500 transition-all flex items-center gap-2"
                    >
                      <Search className="w-3 h-3 text-slate-500" />
                      {search}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Info Text */}
            <p className="text-center text-slate-500 text-sm">
              Press Enter or click Scan to start analysis
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="scanner-loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="card p-12 text-center"
          >
            {/* Animated Scanner */}
            <div className="relative w-32 h-32 mx-auto mb-8">
              {/* Outer Ring */}
              <div className="absolute inset-0 border-2 border-primary-500/20 rounded-full" />
              <div className="absolute inset-0 border-2 border-transparent border-t-primary-500 rounded-full animate-spin" style={{ animationDuration: '2s' }} />
              
              {/* Middle Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 border-2 border-transparent border-t-secondary-500 rounded-full"
              />
              
              {/* Inner Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 border-2 border-transparent border-t-accent-500 rounded-full"
              />

              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="p-4 rounded-full bg-primary-500/20">
                  <Search className="w-8 h-8 text-primary-400" />
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-white mb-2">Analyzing Digital Footprint</h3>
            <p className="text-slate-400 mb-6 font-mono text-sm">{status}</p>

            {/* Progress Bar */}
            <div className="max-w-xs mx-auto">
              <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 6, ease: "easeInOut" }}
                />
              </div>
            </div>

            {/* Scanning Steps */}
            <div className="mt-8 flex justify-center gap-2">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 1, 0.3]
                  }}
                  transition={{ 
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                  className="w-2 h-2 rounded-full bg-primary-500"
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Scanner;

