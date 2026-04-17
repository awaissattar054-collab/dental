import { Calendar, ShieldCheck, Calculator, Users, AlertTriangle, Brain } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Practice Overview</h1>
          <p className="text-secondary mt-1">Welcome back, Dr. Sterling.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-card border border-border rounded-lg shadow-sm font-medium hover:bg-slate-800 transition-colors text-sm">
            Download Reports
          </button>
          <button className="px-4 py-2 bg-accent text-white rounded-lg shadow-lg shadow-accent/20 font-medium hover:bg-blue-600 transition-colors text-sm">
            Add New Patient
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Patients', value: '1,284', trend: '+12%', icon: Users, color: 'text-blue-400' },
          { label: 'Appointments Today', value: '18', trend: '4 urgent', icon: Calendar, color: 'text-amber-400' },
          { label: 'Verify Queue', value: '12', trend: '-2', icon: ShieldCheck, color: 'text-emerald-400' },
          { label: 'Revenue (MTD)', value: '$54,200', trend: '+8%', icon: Calculator, color: 'text-purple-400' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-6 group hover:border-accent/40 relative overflow-hidden group hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 blur-3xl -mr-12 -mt-12 group-hover:bg-accent/10 transition-colors" />
            <div className="flex justify-between items-start relative z-10">
              <div className={cn("p-2.5 bg-background border border-border rounded-xl shadow-inner group-hover:bg-accent/5 transition-colors", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.2em]">MTD</span>
            </div>
            <div className="mt-8 relative z-10">
              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-bold tracking-tight">{stat.value}</h3>
                <span className={cn(
                  "text-[10px] font-extrabold px-1.5 py-0.5 rounded-md",
                  stat.trend.includes('+') ? "text-emerald-400 bg-emerald-500/10" : "text-amber-400 bg-amber-500/10"
                )}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-[11px] font-bold text-secondary/60 uppercase tracking-widest mt-2">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 glass-card p-8 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[100px] -mr-48 -mt-48 pointer-events-none" />
          <div className="flex justify-between items-center mb-10 relative z-10">
            <h2 className="card-title">
              Live Clinical Feed
            </h2>
            <div className="flex items-center gap-2 px-3 py-1 bg-slate-800/50 rounded-full border border-border">
              <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Live Updates</span>
            </div>
          </div>
          <div className="space-y-6 relative z-10">
            {[
              { patient: "Sarah Jenkins", action: "Scheduled Root Canal", detail: "Awaiting insurance verification", time: "2m ago", urgent: false },
              { patient: "Marcus Aurelius", action: "Emergency Extraction", detail: "Level 4 Urgency identified by AI", time: "12m ago", urgent: true },
              { patient: "Alice Freeman", action: "Checked-in: Hygiene", detail: "Patient is in waiting room", time: "25m ago", urgent: false },
              { patient: "Derek Shepherd", action: "Requested Consultation", detail: "Inquiry regarding Whitening options", time: "1h ago", urgent: false },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-5 p-4 rounded-2xl hover:bg-white/5 transition-all group/item border border-transparent hover:border-border/50">
                <div className={cn(
                  "w-12 h-12 rounded-xl border border-border flex items-center justify-center text-secondary transition-all",
                  activity.urgent ? "bg-rose-500/10 border-rose-500/20 text-rose-500" : "bg-slate-800 group-hover/item:bg-accent/10 group-hover/item:text-accent"
                )}>
                   {activity.urgent ? <AlertTriangle className="w-5 h-5" /> : <Users className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <p className="text-sm font-bold text-primary">{activity.patient}</p>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-tighter opacity-40">{activity.time}</span>
                  </div>
                  <p className="text-xs text-secondary/80 mt-0.5">{activity.action} • <span className="opacity-60">{activity.detail}</span></p>
                </div>
                <button className="px-3 py-1.5 bg-accent/10 text-accent border border-accent/20 rounded-lg text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover/item:opacity-100 transform translate-x-2 group-hover/item:translate-x-0 transition-all">
                  Open File
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="glass-card p-8 bg-gradient-to-br from-card to-slate-900 border-accent/20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/30 shadow-lg shadow-accent/10">
                <Brain className="text-accent w-5 h-5" />
              </div>
              <h2 className="card-title !mb-0 text-accent">Clinical Brain</h2>
            </div>
            
            <div className="space-y-6">
              <div className="p-5 border border-rose-500/20 bg-rose-500/5 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-2 right-2 flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
                   <p className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">Priority 5</p>
                </div>
                <p className="text-xs font-bold text-secondary/60 uppercase tracking-widest mb-1">New Triage Alert</p>
                <p className="text-sm font-bold text-primary">Michael Scott</p>
                <p className="text-xs text-secondary mt-1 leading-relaxed">Severe toothache, localized swelling. Potential Abscess detected.</p>
                <button className="mt-5 w-full py-2.5 bg-rose-500 text-white text-[10px] font-bold rounded-xl hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/20 active:scale-95 uppercase tracking-widest">
                  Emergency Protocol
                </button>
              </div>

              <div className="p-5 border border-border bg-slate-800/30 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Neural Stats</p>
                  <span className="text-[10px] font-mono text-accent">98.2% Accuracy</span>
                </div>
                <div className="space-y-3">
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "85%" }}
                      className="h-full bg-accent"
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-tight text-secondary/60">
                    <span>Clinical Bandwidth</span>
                    <span className="text-primary">85% Capacity</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 border-emerald-500/20 bg-emerald-500/5">
            <h2 className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em] mb-4">Patient Acquisition</h2>
            <p className="text-2xl font-bold text-primary">+24 <span className="text-sm text-secondary font-medium ml-1">New Leads</span></p>
            <p className="text-[11px] text-secondary mt-2 leading-relaxed italic">"Lead conversion is up 14% this week following AI scheduling deployment."</p>
          </div>
        </div>
      </div>
    </div>
  );
}
