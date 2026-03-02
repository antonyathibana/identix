import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Shield, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  Phone, 
  ArrowRight, 
  ArrowLeft,
  Loader2,
  Check,
  Chrome,
  Github,
  Apple
} from "lucide-react";

const RegistrationScreen = ({ onRegister, onNavigateToLogin }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    fullName: "",
    phone: "",
    acceptTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const totalSteps = 3;

  const updateFormData = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: null });
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    if (step === 1) {
      if (!formData.email) {
        newErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Please enter a valid email";
      }
      
      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (formData.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters";
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords don't match";
      }
    }
    
    if (step === 2) {
      if (!formData.fullName) {
        newErrors.fullName = "Full name is required";
      }
    }
    
    if (step === 3) {
      if (!formData.acceptTerms) {
        newErrors.acceptTerms = "You must accept the terms and conditions";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    onRegister();
  };

  // Password strength calculation
  const getPasswordStrength = () => {
    const password = formData.password;
    if (!password) return { score: 0, label: "", color: "" };
    
    let score = 0;
    if (password.length >= 8) score += 20;
    if (password.length >= 12) score += 20;
    if (/[A-Z]/.test(password)) score += 20;
    if (/[0-9]/.test(password)) score += 20;
    if (/[^A-Za-z0-9]/.test(password)) score += 20;

    if (score <= 20) return { score, label: "Weak", color: "bg-error-500" };
    if (score <= 40) return { score, label: "Fair", color: "bg-warning-500" };
    if (score <= 60) return { score, label: "Good", color: "bg-yellow-400" };
    if (score <= 80) return { score, label: "Strong", color: "bg-success-400" };
    return { score, label: "Excellent", color: "bg-success-500" };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -right-20 w-96 h-96 bg-secondary-500/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 -left-20 w-96 h-96 bg-primary-500/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-accent-500/10 rounded-full blur-[80px]" />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo Section */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center justify-center mb-4"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl blur-lg opacity-50" />
              <div className="relative bg-gradient-to-br from-primary-500 to-secondary-500 p-4 rounded-2xl">
                <Shield className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
            </div>
          </motion.div>
          
          <h1 className="text-2xl font-bold text-white mb-1">Create Account</h1>
          <p className="text-slate-400 text-sm">Join Identix and secure your digital identity</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  step < currentStep
                    ? "bg-success-500 text-white"
                    : step === currentStep
                    ? "bg-primary-500 text-white"
                    : "bg-slate-700 text-slate-400"
                }`}
              >
                {step < currentStep ? (
                  <Check className="w-4 h-4" />
                ) : (
                  step
                )}
              </div>
              {step < 3 && (
                <div
                  className={`w-8 h-0.5 mx-1 ${
                    step < currentStep ? "bg-success-500" : "bg-slate-700"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="card">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h2 className="text-lg font-semibold text-white mb-4">Account Details</h2>
                
                {/* Email */}
                <div className="space-y-2">
                  <label className="input-label">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      placeholder="you@example.com"
                      className={`input-field pl-12 ${errors.email ? 'input-error' : ''}`}
                    />
                  </div>
                  {errors.email && <p className="input-error-message">{errors.email}</p>}
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <label className="input-label">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => updateFormData("password", e.target.value)}
                      placeholder="••••••••"
                      className={`input-field pl-12 pr-12 ${errors.password ? 'input-error' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && <p className="input-error-message">{errors.password}</p>}
                  
                  {/* Password Strength Indicator */}
                  {formData.password && (
                    <div className="space-y-2">
                      <div className="progress-bar">
                        <div 
                          className={`progress-bar-fill ${passwordStrength.color}`}
                          style={{ width: `${passwordStrength.score}%` }}
                        />
                      </div>
                      <p className={`text-xs ${passwordStrength.color.replace('bg-', 'text-')}`}>
                        {passwordStrength.label}
                      </p>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <label className="input-label">Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={(e) => updateFormData("confirmPassword", e.target.value)}
                      placeholder="••••••••"
                      className={`input-field pl-12 ${errors.confirmPassword ? 'input-error' : ''}`}
                    />
                  </div>
                  {errors.confirmPassword && <p className="input-error-message">{errors.confirmPassword}</p>}
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h2 className="text-lg font-semibold text-white mb-4">Personal Information</h2>
                
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="input-label">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => updateFormData("fullName", e.target.value)}
                      placeholder="John Doe"
                      className={`input-field pl-12 ${errors.fullName ? 'input-error' : ''}`}
                    />
                  </div>
                  {errors.fullName && <p className="input-error-message">{errors.fullName}</p>}
                </div>

                {/* Phone (Optional) */}
                <div className="space-y-2">
                  <label className="input-label">Phone Number <span className="text-slate-500">(Optional)</span></label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="input-field pl-12"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h2 className="text-lg font-semibold text-white mb-4">Review & Confirm</h2>

                {/* Summary */}
                <div className="bg-slate-800/50 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Email</span>
                    <span className="text-white text-sm">{formData.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 text-sm">Name</span>
                    <span className="text-white text-sm">{formData.fullName}</span>
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => updateFormData("acceptTerms", !formData.acceptTerms)}
                    className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                      formData.acceptTerms 
                        ? 'bg-primary-500 border-primary-500' 
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    {formData.acceptTerms && (
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-3 h-3 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </motion.svg>
                    )}
                  </button>
                  <p className="text-sm text-slate-400">
                    I agree to the{" "}
                    <a href="#" className="text-primary-400 hover:text-primary-300">Terms of Service</a>
                    {" "}and{" "}
                    <a href="#" className="text-primary-400 hover:text-primary-300">Privacy Policy</a>
                  </p>
                </div>
                {errors.acceptTerms && <p className="input-error-message">{errors.acceptTerms}</p>}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="btn-secondary flex-1"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            )}
            
            {currentStep < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn-primary flex-1"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading}
                className="btn-primary flex-1"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <Check className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-brand-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-brand-card px-4 text-sm text-slate-500">or sign up with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-3 gap-3">
            <SocialButton icon={<Chrome className="w-5 h-5" />} label="Google" />
            <SocialButton icon={<Apple className="w-5 h-5" />} label="Apple" />
            <SocialButton icon={<Github className="w-5 h-5" />} label="GitHub" />
          </div>
        </div>

        {/* Login Link */}
        <p className="text-center mt-6 text-slate-400 text-sm">
          Already have an account?{" "}
          <button 
            onClick={onNavigateToLogin}
            className="text-primary-400 font-semibold hover:text-primary-300"
          >
            Sign in
          </button>
        </p>
      </motion.div>
    </div>
  );
};

const SocialButton = ({ icon, label }) => (
  <button
    type="button"
    className="btn-secondary flex items-center justify-center py-3"
    aria-label={`Sign up with ${label}`}
  >
    {icon}
  </button>
);

export default RegistrationScreen;

