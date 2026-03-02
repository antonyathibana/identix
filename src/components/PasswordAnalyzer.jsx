import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  Lock, 
  Eye, 
  EyeOff, 
  Copy, 
  RefreshCw,
  Check,
  X,
  AlertTriangle
} from "lucide-react";

const PasswordAnalyzer = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState({ score: 0, label: "Enter Password", color: "" });

  const checks = [
    { id: "length", label: "At least 8 characters", test: (p) => p.length >= 8 },
    { id: "length12", label: "At least 12 characters", test: (p) => p.length >= 12 },
    { id: "uppercase", label: "Contains uppercase letter", test: (p) => /[A-Z]/.test(p) },
    { id: "lowercase", label: "Contains lowercase letter", test: (p) => /[a-z]/.test(p) },
    { id: "number", label: "Contains number", test: (p) => /[0-9]/.test(p) },
    { id: "special", label: "Contains special character", test: (p) => /[^A-Za-z0-9]/.test(p) },
    { id: "noCommon", label: "Not a common password", test: (p) => !commonPasswords.includes(p.toLowerCase()) },
  ];

  const commonPasswords = [
    "password", "123456", "12345678", "qwerty", "abc123",
    "monkey", "1234567", "letmein", "trustno1", "dragon",
    "baseball", "iloveyou", "master", "sunshine", "ashley"
  ];

  useEffect(() => {
    if (!password) {
      setStrength({ score: 0, label: "Enter Password", color: "" });
      return;
    }

    let score = 0;
    let passedChecks = 0;

    checks.forEach((check) => {
      if (check.test(password)) {
        score += Math.round(100 / checks.length);
        passedChecks++;
      }
    });

    // Bonus for exceeding requirements
    if (password.length > 16) score += 5;
    if (password.length > 20) score += 5;

    let label = "Very Weak";
    let color = "text-error-500";

    if (score >= 90) { label = "Excellent"; color = "text-success-500"; }
    else if (score >= 75) { label = "Strong"; color = "text-success-400"; }
    else if (score >= 60) { label = "Good"; color = "text-warning-400"; }
    else if (score >= 40) { label = "Fair"; color = "text-warning-500"; }
    else if (score >= 20) { label = "Weak"; color = "text-error-400"; }

    setStrength({ 
      score: Math.min(score, 100), 
      label, 
      color,
      passedChecks
    });
  }, [password]);

  const getStrengthColor = () => {
    if (strength.score >= 75) return "from-success-500 to-success-400";
    if (strength.score >= 50) return "from-warning-500 to-warning-400";
    return "from-error-500 to-error-400";
  };

  const generatePassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let result = "";
    for (let i = 0; i < 16; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
  };

  const suggestions = [
    "Use a unique password for each account",
    "Consider using a password manager",
    "Enable two-factor authentication where available",
    "Never share passwords via email or messaging"
  ];

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-xl bg-primary-500/10">
            <Lock className="w-6 h-6 text-primary-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Password Strength Test</h2>
            <p className="text-slate-400 text-sm">Check how secure your password is</p>
          </div>
        </div>

        {/* Password Input */}
        <div className="relative mb-6">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter a password to analyze..."
            className="input-field pr-24 font-mono text-lg"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700/50"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
            {password && (
              <button
                onClick={copyPassword}
                className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-slate-700/50"
              >
                <Copy className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Strength Meter */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 text-sm">Strength</span>
            <span className={`font-semibold ${strength.color}`}>
              {strength.label}
            </span>
          </div>
          
          <div className="relative h-3 bg-slate-700/50 rounded-full overflow-hidden">
            <motion.div
              className={`absolute left-0 top-0 h-full bg-gradient-to-r ${getStrengthColor()} rounded-full`}
              initial={{ width: 0 }}
              animate={{ width: `${strength.score}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            
            {/* Segments */}
            <div className="absolute inset-0 flex">
              <div className="flex-1 border-r border-slate-800" />
              <div className="flex-1 border-r border-slate-800" />
              <div className="flex-1 border-r border-slate-800" />
              <div className="flex-1" />
            </div>
          </div>

          {/* Score */}
          <div className="text-center">
            <span className={`text-4xl font-bold ${strength.color}`}>
              {strength.score}
            </span>
            <span className="text-slate-500 text-sm">/100</span>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="btn-secondary w-full mt-6"
        >
          <RefreshCw className="w-4 h-4" />
          Generate Strong Password
        </button>
      </motion.div>

      {/* Requirements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Password Requirements</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {checks.map((check, index) => {
            const passed = check.test(password);
            return (
              <motion.div
                key={check.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                  passed 
                    ? "bg-success-500/5 text-success-400" 
                    : password 
                      ? "bg-slate-800/30 text-slate-500" 
                      : "bg-slate-800/30 text-slate-500"
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  passed ? "bg-success-500/20" : "bg-slate-700"
                }`}>
                  {passed ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <X className="w-3 h-3" />
                  )}
                </div>
                <span className="text-sm">{check.label}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Suggestions */}
      {password && strength.score < 75 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-warning-400" />
            Security Tips
          </h3>
          <div className="space-y-3">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/30"
              >
                <Shield className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <p className="text-slate-300 text-sm">{suggestion}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Privacy Notice */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="p-4 rounded-xl bg-slate-800/30 border border-brand-border"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-success--0 mt-0.5400 flex-shrink" />
          <div>
            <p className="text-white text-sm font-medium mb-1">Your password never leaves your device</p>
            <p className="text-slate-400 text-xs">
              All analysis happens locally in your browser. We never store, transmit, or log your password.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PasswordAnalyzer;

