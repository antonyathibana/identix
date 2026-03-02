import { motion } from "framer-motion";
import { ShieldCheck, Search, Globe, Lock } from "lucide-react";

const Hero = () => {
    return (
        <div className="relative z-10 text-center py-24 px-4 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-brand-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50 mb-8 backdrop-blur-sm">
                    <ShieldCheck className="w-3 h-3 text-brand-primary" />
                    <span className="text-slate-300 text-xs font-medium tracking-wide">ENTERPRISE GRADE SECURITY ANALYTICS</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight text-white">
                    Digital Identity <br />
                    <span className="text-gradient">Exposure Analysis</span>
                </h1>

                <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl mb-12 font-light leading-relaxed">
                    Comprehensive OSINT scanning to visualize and secure your digital footprint across public and deep web vectors.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-8 text-left"
            >
                <FeatureCard
                    icon={<Search className="w-5 h-5 text-brand-primary" />}
                    title="Deep Search"
                    desc="Advanced indexing of public records and social footprint markers."
                />
                <FeatureCard
                    icon={<Globe className="w-5 h-5 text-brand-secondary" />}
                    title="Global Coverage"
                    desc="Cross-reference analysis against international data breach repositories."
                />
                <FeatureCard
                    icon={<Lock className="w-5 h-5 text-emerald-400" />}
                    title="Privacy First"
                    desc="Zero-retention policy. We analyze public data without storing sensitive inputs."
                />
            </motion.div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <div className="glass-panel p-6 rounded-xl transition-all duration-300 hover:transform hover:-translate-y-1 group border border-slate-800 bg-slate-900/40">
        <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-slate-800/50 text-white group-hover:bg-brand-primary/10 transition-colors">
                {icon}
            </div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed pl-1">{desc}</p>
    </div>
);

export default Hero;
