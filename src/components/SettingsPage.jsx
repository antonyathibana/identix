import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Shield, 
  User, 
  Lock, 
  Bell, 
  Moon, 
  Sun, 
  Globe, 
  Download, 
  Trash2,
  FileText,
  ChevronRight,
  Info,
  ExternalLink,
  Check
} from "lucide-react";

const SettingsPage = () => {
  const [theme, setTheme] = useState("dark");
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    breaches: true,
    weekly: false
  });
  const [language, setLanguage] = useState("en");

  const SettingSection = ({ title, icon, children }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        {icon && <span className="text-primary-400">{icon}</span>}
        {title}
      </h3>
      <div className="space-y-1">
        {children}
      </div>
    </motion.div>
  );

  const SettingRow = ({ icon: Icon, label, description, action, rightElement, onClick }) => (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-slate-800/30 transition-colors group"
    >
      <div className="flex items-center gap-4">
        {Icon && (
          <div className="p-2 rounded-lg bg-slate-700/50">
            <Icon className="w-4 h-4 text-slate-400 group-hover:text-primary-400 transition-colors" />
          </div>
        )}
        <div className="text-left">
          <p className="text-white font-medium">{label}</p>
          {description && (
            <p className="text-slate-400 text-sm">{description}</p>
          )}
        </div>
      </div>
      {rightElement || <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-slate-400" />}
    </button>
  );

  const ToggleRow = ({ icon: Icon, label, description, checked, onChange }) => (
    <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-800/30 transition-colors">
      <div className="flex items-center gap-4">
        {Icon && (
          <div className="p-2 rounded-lg bg-slate-700/50">
            <Icon className="w-4 h-4 text-slate-400" />
          </div>
        )}
        <div>
          <p className="text-white font-medium">{label}</p>
          {description && (
            <p className="text-slate-400 text-sm">{description}</p>
          )}
        </div>
      </div>
      <button
        onClick={onChange}
        className={`toggle ${checked ? 'toggle-checked' : 'toggle-unchecked'}`}
      >
        <span className="toggle-thumb" />
      </button>
    </div>
  );

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400">Manage your account preferences</p>
      </motion.div>

      {/* Account Section */}
      <SettingSection title="Account" icon={<User className="w-5 h-5" />}>
        <SettingRow
          icon={User}
          label="Edit Profile"
          description="Update your personal information"
          onClick={() => {}}
        />
        <SettingRow
          icon={Lock}
          label="Change Password"
          description="Update your password"
          onClick={() => {}}
        />
        <SettingRow
          icon={Shield}
          label="Two-Factor Authentication"
          description="Add an extra layer of security"
          rightElement={
            <span className="badge-success">
              <Check className="w-3 h-3" />
              Enabled
            </span>
          }
          onClick={() => {}}
        />
      </SettingSection>

      {/* Preferences Section */}
      <SettingSection title="Preferences" icon={<Moon className="w-5 h-5" />}>
        {/* Theme Selector */}
        <div className="p-4 rounded-xl hover:bg-slate-800/30 transition-colors">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-2 rounded-lg bg-slate-700/50">
              <Moon className="w-4 h-4 text-slate-400" />
            </div>
            <div>
              <p className="text-white font-medium">Appearance</p>
              <p className="text-slate-400 text-sm">Customize the app look</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 ml-14">
            <button
              onClick={() => setTheme("light")}
              className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                theme === "light"
                  ? "border-primary-500 bg-primary-500/10"
                  : "border-transparent hover:border-slate-600"
              }`}
            >
              <Sun className="w-5 h-5 text-slate-400" />
              <span className="text-xs text-slate-400">Light</span>
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                theme === "dark"
                  ? "border-primary-500 bg-primary-500/10"
                  : "border-transparent hover:border-slate-600"
              }`}
            >
              <Moon className="w-5 h-5 text-slate-400" />
              <span className="text-xs text-slate-400">Dark</span>
            </button>
            <button
              onClick={() => setTheme("system")}
              className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                theme === "system"
                  ? "border-primary-500 bg-primary-500/10"
                  : "border-transparent hover:border-slate-600"
              }`}
            >
              <Globe className="w-5 h-5 text-slate-400" />
              <span className="text-xs text-slate-400">System</span>
            </button>
          </div>
        </div>

        {/* Language Selector */}
        <SettingRow
          icon={Globe}
          label="Language"
          description={language === "en" ? "English" : "Spanish"}
          rightElement={
            <span className="text-slate-400 text-sm">English</span>
          }
          onClick={() => {}}
        />
      </SettingSection>

      {/* Notifications Section */}
      <SettingSection title="Notifications" icon={<Bell className="w-5 h-5" />}>
        <ToggleRow
          icon={Bell}
          label="Email Notifications"
          description="Receive updates via email"
          checked={notifications.email}
          onChange={() => setNotifications({ ...notifications, email: !notifications.email })}
        />
        <ToggleRow
          icon={Bell}
          label="Push Notifications"
          description="Receive instant notifications"
          checked={notifications.push}
          onChange={() => setNotifications({ ...notifications, push: !notifications.push })}
        />
        <ToggleRow
          icon={Shield}
          label="Breach Alerts"
          description="Get notified about new breaches"
          checked={notifications.breaches}
          onChange={() => setNotifications({ ...notifications, breaches: !notifications.breaches })}
        />
        <ToggleRow
          icon={FileText}
          label="Weekly Report"
          description="Receive weekly security summary"
          checked={notifications.weekly}
          onChange={() => setNotifications({ ...notifications, weekly: !notifications.weekly })}
        />
      </SettingSection>

      {/* Privacy Section */}
      <SettingSection title="Privacy & Data" icon={<Download className="w-5 h-5" />}>
        <SettingRow
          icon={Download}
          label="Export Data"
          description="Download all your data"
          onClick={() => {}}
        />
        <SettingRow
          icon={Trash2}
          label="Delete Account"
          description="Permanently delete your account and data"
          rightElement={
            <span className="text-error-400 text-sm font-medium">Delete</span>
          }
          onClick={() => {}}
        />
      </SettingSection>

      {/* About Section */}
      <SettingSection title="About" icon={<Info className="w-5 h-5" />}>
        <SettingRow
          icon={FileText}
          label="Terms of Service"
          rightElement={
            <ExternalLink className="w-4 h-4 text-slate-500" />
          }
          onClick={() => {}}
        />
        <SettingRow
          icon={Shield}
          label="Privacy Policy"
          rightElement={
            <ExternalLink className="w-4 h-4 text-slate-500" />
          }
          onClick={() => {}}
        />
        <SettingRow
          icon={Info}
          label="Version"
          rightElement={
            <span className="text-slate-400 text-sm">1.0.0</span>
          }
          onClick={() => {}}
        />
        <SettingRow
          icon={Globe}
          label="Open Source Licenses"
          onClick={() => {}}
        />
      </SettingSection>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center py-8"
      >
        <p className="text-slate-500 text-sm mb-2">
          © {new Date().getFullYear()} Identix Security Systems
        </p>
        <p className="text-slate-600 text-xs">
          Made with ❤️ for a safer internet
        </p>
      </motion.div>
    </div>
  );
};

export default SettingsPage;

