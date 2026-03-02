import { motion } from "framer-motion";
import { 
  Shield, 
  Search, 
  Key, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  Clock,
  ChevronRight,
  Activity,
  Eye,
  Lock,
  User
} from "lucide-react";

const Dashboard = ({ onNavigate }) => {
  const user = {
    name: "Alex Thompson",
    email: "alex@example.com",
    avatar: null // Would be an image URL
  };

  const stats = [
    { 
      label: "Total Scans", 
      value: "247", 
      change: "+12%",
      trend: "up",
      icon: Search,
      color: "primary"
    },
    { 
      label: "Active Alerts", 
      value: "3", 
      change: "-25%",
      trend: "down",
      icon: AlertTriangle,
      color: "warning"
    },
    { 
      label: "Protected", 
      value: "12", 
      change: "+8%",
      trend: "up",
      icon: Lock,
      color: "success"
    },
    { 
      label: "Risk Score", 
      value: "78", 
      change: "+5%",
      trend: "up",
      icon: Shield,
      color: "secondary"
    }
  ];

  const recentActivity = [
    {
      type: "scan",
      title: "Email scan completed",
      description: "john.doe@email.com analyzed",
      time: "2 hours ago",
      icon: Search
    },
    {
      type: "alert",
      title: "New breach detected",
      description: "Found in LinkedIn 2023 breach",
      time: "5 hours ago",
      icon: AlertTriangle
    },
    {
      type: "password",
      title: "Password audit passed",
      description: "All passwords meet security standards",
      time: "1 day ago",
      icon: Key
    },
    {
      type: "scan",
      title: "Domain scan completed",
      description: "company.com analyzed",
      time: "2 days ago",
      icon: Search
    }
  ];

  const quickActions = [
    {
      title: "Quick Scan",
      description: "Scan an email or username",
      icon: Search,
      action: () => onNavigate('scanner'),
      gradient: "from-primary-500 to-secondary-500"
    },
    {
      title: "Password Audit",
      description: "Check password strength",
      icon: Key,
      action: () => onNavigate('password'),
      gradient: "from-accent-500 to-primary-500"
    },
    {
      title: "View Report",
      description: "See detailed analysis",
      icon: Activity,
      action: () => onNavigate('results'),
      gradient: "from-success-500 to-accent-500"
    }
  ];

  const getCurrentDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">
            Welcome back, {user.name.split(' ')[0]}
          </h1>
          <p className="text-slate-400">{getCurrentDate()}</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-success-500/10 border border-success-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success-500"></span>
            </span>
            <span className="text-success-400 text-sm font-medium">System Operational</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card p-5 group hover:scale-[1.02] transition-transform"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl ${
                stat.color === 'primary' ? 'bg-primary-500/10 text-primary-400' :
                stat.color === 'warning' ? 'bg-warning-500/10 text-warning-400' :
                stat.color === 'success' ? 'bg-success-500/10 text-success-400' :
                'bg-secondary-500/10 text-secondary-400'
              }`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${
                stat.trend === 'up' ? 'text-success-400' : 'text-error-400'
              }`}>
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {stat.change}
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-slate-400 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={action.title}
              onClick={action.action}
              className="card p-5 text-left group hover:border-primary-500/30 transition-all"
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${action.gradient} mb-4`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-white font-semibold mb-1 group-hover:text-primary-400 transition-colors">
                {action.title}
              </h3>
              <p className="text-slate-400 text-sm">{action.description}</p>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity & Risk Overview */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
            <button className="text-primary-400 text-sm font-medium hover:text-primary-300 flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-800/30 transition-colors group"
              >
                <div className={`p-2 rounded-lg ${
                  activity.type === 'scan' ? 'bg-primary-500/10 text-primary-400' :
                  activity.type === 'alert' ? 'bg-warning-500/10 text-warning-400' :
                  'bg-success-500/10 text-success-400'
                }`}>
                  <activity.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-medium truncate">{activity.title}</h4>
                  <p className="text-slate-400 text-sm truncate">{activity.description}</p>
                </div>
                <div className="flex items-center gap-1 text-slate-500 text-xs">
                  <Clock className="w-3 h-3" />
                  {activity.time}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Risk Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Risk Overview</h2>
          
          {/* Risk Gauge */}
          <div className="relative flex justify-center mb-6">
            <div className="w-40 h-40 relative">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background arc */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-700"
                />
                {/* Progress arc */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="251.2"
                  strokeDashoffset="62.8"
                  className="transition-all duration-1000"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">78</span>
                <span className="text-slate-400 text-xs">Security Score</span>
              </div>
            </div>
          </div>

          {/* Risk Breakdown */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Email Security</span>
              <span className="text-success-400 text-sm font-medium">Good</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Password Strength</span>
              <span className="text-warning-400 text-sm font-medium">Fair</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-sm">Data Breaches</span>
              <span className="text-error-400 text-sm font-medium">3 Found</span>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => onNavigate('scanner')}
            className="w-full mt-6 btn-secondary"
          >
            Run Full Analysis
          </button>
        </motion.div>
      </div>

      {/* Threat Level Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-warning-500/10 to-error-500/10 border border-warning-500/20 p-6"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-warning-500/10 rounded-full blur-80 -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative flex items-start gap-4">
          <div className="p-3 rounded-xl bg-warning-500/20">
            <Eye className="w-6 h-6 text-warning-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-white font-semibold mb-1">3 Exposures Detected</h3>
            <p className="text-slate-400 text-sm mb-4">
              Your email was found in 3 data breaches. We recommend taking immediate action to secure your accounts.
            </p>
            <button
              onClick={() => onNavigate('results')}
              className="btn-primary btn-sm"
            >
              View Details
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;

