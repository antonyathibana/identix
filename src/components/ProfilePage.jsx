import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Shield, 
  User, 
  Mail, 
  Calendar, 
  Edit3, 
  Camera, 
  Key, 
  Link, 
  AlertTriangle,
  Check,
  ChevronRight,
  LogOut,
  Trash2
} from "lucide-react";

const ProfilePage = ({ onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex Thompson",
    email: "alex@example.com",
    phone: "+1 (555) 123-4567",
    avatar: null,
    memberSince: "January 2024",
    totalScans: 247,
    accountAge: "6 months",
    securityScore: 78
  });

  const [editedProfile, setEditedProfile] = useState({ ...profile });

  const handleSave = () => {
    setProfile({ ...editedProfile });
    setIsEditing(false);
  };

  const linkedAccounts = [
    { provider: "Google", email: "alex@gmail.com", connected: true },
    { provider: "GitHub", email: "alexthompson", connected: true },
    { provider: "Twitter", connected: false }
  ];

  const securitySettings = [
    { label: "Two-Factor Authentication", enabled: true, icon: Shield },
    { label: "Login Notifications", enabled: true, icon: AlertTriangle },
    { label: "Biometric Login", enabled: false, icon: Key }
  ];

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <h1 className="text-3xl font-bold text-white">Profile</h1>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="btn-secondary btn-sm"
        >
          {isEditing ? (
            <>
              <Check className="w-4 h-4" />
              Save
            </>
          ) : (
            <>
              <Edit3 className="w-4 h-4" />
              Edit
            </>
          )}
        </button>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card"
      >
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-3xl font-bold">
              {profile.name.split(' ').map(n => n[0]).join('')}
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 p-2 bg-brand-card rounded-full border border-brand-border hover:border-primary-500 transition-colors">
                <Camera className="w-4 h-4 text-slate-400" />
              </button>
            )}
          </div>
          
          {isEditing ? (
            <input
              type="text"
              value={editedProfile.name}
              onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
              className="input-field text-center py-2"
            />
          ) : (
            <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
          )}
        </div>

        {/* Info Fields */}
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30">
            <Mail className="w-5 h-5 text-slate-400" />
            <div className="flex-1">
              <p className="text-xs text-slate-500 uppercase tracking-wide">Email</p>
              {isEditing ? (
                <input
                  type="email"
                  value={editedProfile.email}
                  onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                  className="w-full bg-transparent text-white focus:outline-none"
                />
              ) : (
                <p className="text-white">{profile.email}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30">
            <User className="w-5 h-5 text-slate-400" />
            <div className="flex-1">
              <p className="text-xs text-slate-500 uppercase tracking-wide">Phone</p>
              {isEditing ? (
                <input
                  type="tel"
                  value={editedProfile.phone}
                  onChange={(e) => setEditedProfile({ ...editedProfile, phone: e.target.value })}
                  className="w-full bg-transparent text-white focus:outline-none"
                />
              ) : (
                <p className="text-white">{profile.phone}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30">
            <Calendar className="w-5 h-5 text-slate-400" />
            <div className="flex-1">
              <p className="text-xs text-slate-500 uppercase tracking-wide">Member Since</p>
              <p className="text-white">{profile.memberSince}</p>
            </div>
          </div>
        </div>

        {isEditing && (
          <button
            onClick={handleSave}
            className="w-full mt-6 btn-primary"
          >
            Save Changes
          </button>
        )}
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-3 gap-4"
      >
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-white">{profile.totalScans}</p>
          <p className="text-slate-400 text-xs">Total Scans</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-white">{profile.accountAge}</p>
          <p className="text-slate-400 text-xs">Account Age</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-primary-400">{profile.securityScore}</p>
          <p className="text-slate-400 text-xs">Security Score</p>
        </div>
      </motion.div>

      {/* Linked Accounts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Link className="w-5 h-5 text-primary-400" />
          Linked Accounts
        </h3>
        <div className="space-y-3">
          {linkedAccounts.map((account, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-800/30 hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-300">
                    {account.provider[0]}
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium">{account.provider}</p>
                  <p className="text-slate-400 text-sm">{account.email || "Not connected"}</p>
                </div>
              </div>
              {account.connected ? (
                <span className="badge-success">
                  <Check className="w-3 h-3" />
                  Connected
                </span>
              ) : (
                <button className="text-primary-400 text-sm font-medium hover:text-primary-300">
                  Connect
                </button>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Security Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary-400" />
          Security
        </h3>
        <div className="space-y-3">
          {securitySettings.map((setting, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-xl bg-slate-800/30"
            >
              <div className="flex items-center gap-3">
                <setting.icon className="w-5 h-5 text-slate-400" />
                <span className="text-white">{setting.label}</span>
              </div>
              <button
                className={`toggle ${setting.enabled ? 'toggle-checked' : 'toggle-unchecked'}`}
              >
                <span className="toggle-thumb" />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card border-error-500/20"
      >
        <h3 className="text-lg font-semibold text-error-400 mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Danger Zone
        </h3>
        <div className="space-y-3">
          <button className="w-full flex items-center justify-between p-4 rounded-xl bg-error-500/5 hover:bg-error-500/10 transition-colors group">
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-slate-400 group-hover:text-error-400 transition-colors" />
              <span className="text-white">Sign Out</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-error-400" />
          </button>
          
          <button className="w-full flex items-center justify-between p-4 rounded-xl bg-error-500/5 hover:bg-error-500/10 transition-colors group">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-slate-400 group-hover:text-error-400 transition-colors" />
              <span className="text-white">Delete Account</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-error-400" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;

