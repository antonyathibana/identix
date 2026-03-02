import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  Loader2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Copy,
  Check,
  ArrowLeft
} from "lucide-react";

const LoginScreen = ({ onLogin, onNavigateToRegister }) => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);

  // Generate random 6-digit OTP
  const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  // Copy OTP to clipboard
  const copyOTP = () => {
    navigator.clipboard.writeText(generatedOtp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Countdown timer for resend OTP
  useEffect(() => {
    let interval;
    if (otpSent && countdown > 0 && !isVerified) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, countdown, isVerified]);

  const validateEmail = () => {
    if (!email) {
      setError("Email is required");
      return false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email");
      return false;
    }
    setError("");
    return true;
  };

  const handleSendOTP = async (e) => {
    e.preventDefault();
    
    if (!validateEmail()) return;

    setIsLoading(true);
    setError("");
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Generate random OTP
    const newOtp = generateOTP();
    setGeneratedOtp(newOtp);
    
    setIsLoading(false);
    setOtpSent(true);
    setCountdown(30);
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    
    if (!otp) {
      setError("Please enter the OTP");
      return;
    }

    setIsLoading(true);
    setError("");
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if OTP is correct
    if (otp === generatedOtp) {
      setIsLoading(false);
      setIsVerified(true);
      setSuccess("Verification successful!");
      // Trigger login after success
      setTimeout(() => {
        onLogin();
      }, 1500);
    } else {
      setIsLoading(false);
      setError("Invalid OTP. Please try again.");
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) return;
    
    setIsLoading(true);
    setError("");
    setOtp("");
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Generate new OTP
    const newOtp = generateOTP();
    setGeneratedOtp(newOtp);
    
    setIsLoading(false);
    setCountdown(30);
    setSuccess("New OTP sent successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setOtp(value);
    if (error) setError("");
  };

  const handleSubmit = otpSent ? handleVerifyOTP : handleSendOTP;

  // Handle back button - reset OTP flow
  const handleBack = () => {
    setOtpSent(false);
    setOtp("");
    setGeneratedOtp("");
    setCountdown(30);
    setError("");
    setSuccess("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-20 w-96 h-96 bg-primary-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-secondary-500/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/5 rounded-full blur-[100px]" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* OTP Display - Top Right Corner */}
      {otpSent && generatedOtp && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-4 right-4 z-20"
        >
          <div className="bg-gradient-to-r from-primary-600/90 to-secondary-600/90 backdrop-blur-sm border border-white/10 rounded-xl p-3 shadow-lg">
            <p className="text-xs text-white/70 mb-1">Test OTP</p>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-mono font-bold text-white tracking-wider">
                {generatedOtp}
              </span>
              <button
                onClick={copyOTP}
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                title="Copy OTP"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-white/70" />
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo Section */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center justify-center mb-6"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl blur-lg opacity-50" />
              <div className="relative bg-gradient-to-br from-primary-500 to-secondary-500 p-4 rounded-2xl">
                <Shield className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
            </div>
          </motion.div>
          
          <h1 className="text-3xl font-bold text-white mb-2">
            {isVerified ? "Welcome!" : "Welcome Back"}
          </h1>
          <p className="text-slate-400">
            {isVerified 
              ? "Authenticating your account..." 
              : otpSent 
                ? "Enter the code sent to your email" 
                : "Sign in to access your security dashboard"
            }
          </p>
        </div>

        {/* Back Button - Only show when OTP is sent */}
        {otpSent && !isVerified && (
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            type="button"
            onClick={handleBack}
            className="absolute top-0 left-0 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </motion.button>
        )}

        {/* Login Form Card */}
        <div className="card">
          <AnimatePresence mode="wait">
            {isVerified ? (
              // Success State
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-success-500/20 rounded-full mb-4"
                >
                  <CheckCircle2 className="w-10 h-10 text-success-500" />
                </motion.div>
                <h2 className="text-xl font-semibold text-white mb-2">Verification Successful</h2>
                <p className="text-slate-400">Redirecting to dashboard...</p>
              </motion.div>
            ) : (
              // Login Form
              <motion.form
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="email" className="input-label">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="you@example.com"
                    disabled={otpSent}
                    className={`input-field ${error && !otpSent ? 'input-error' : ''} ${otpSent ? 'opacity-60 cursor-not-allowed' : ''}`}
                  />
                </div>

                {/* OTP Input Section */}
                {otpSent && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    {/* OTP sent message */}
                    <div className="bg-success-500/10 border border-success-500/20 rounded-xl p-4 text-center">
                      <div className="w-10 h-10 bg-success-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <CheckCircle2 className="w-5 h-5 text-success-500" />
                      </div>
                      <p className="text-sm text-success-400 font-medium">OTP sent successfully!</p>
                      <p className="text-xs text-slate-400 mt-1">We've sent a verification code to</p>
                      <p className="text-sm text-white font-medium">{email}</p>
                    </div>

                    {/* OTP Input */}
                    <div className="space-y-2">
                      <label htmlFor="otp" className="input-label text-center block">Enter Verification Code</label>
                      <input
                        id="otp"
                        type="text"
                        value={otp}
                        onChange={handleOtpChange}
                        placeholder="------"
                        className={`input-field text-center text-3xl tracking-[0.5em] font-mono !py-4 ${error ? 'input-error' : 'focus:border-primary-500'}`}
                        maxLength={6}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                      />
                    </div>
                    
                    {/* Resend OTP */}
                    <div className="flex items-center justify-center gap-2 pt-2">
                      <span className="text-sm text-slate-400">
                        {countdown > 0 ? (
                          <>Didn't receive? Resend in <span className="text-primary-400 font-semibold">{countdown}s</span></>
                        ) : (
                          <button
                            type="button"
                            onClick={handleResendOTP}
                            disabled={isLoading}
                            className="flex items-center gap-1.5 text-primary-400 hover:text-primary-300 transition-colors font-semibold"
                          >
                            <RotateCcw className="w-4 h-4" />
                            Resend OTP
                          </button>
                        )}
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* Success Message */}
                {success && !otpSent && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-success-500 text-center"
                  >
                    {success}
                  </motion.p>
                )}

                {/* Error Message */}
                {error && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="input-error-message flex items-center justify-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    {error}
                  </motion.p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary w-full !py-4 text-lg font-semibold"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      {otpSent ? "Verifying..." : "Sending OTP..."}
                    </span>
                  ) : (
                    otpSent ? "Verify OTP" : "Send OTP"
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginScreen;

