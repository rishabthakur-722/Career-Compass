import { Target, TrendingUp, Book, ExternalLink, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/auth-context";

interface SkillItem {
  name: string;
  current: number;
  required: number;
  gap: number;
  category: string;
  color: string;
}

interface Resource {
  skill: string;
  name: string;
  url: string;
  free: boolean;
  weeks: number;
}

export function SkillGap() {
  const [targetRole, setTargetRole] = useState("");
  const [availableCareers, setAvailableCareers] = useState<string[]>([]);
  const [skillsList, setSkillsList] = useState<SkillItem[]>([]);
  const [readiness, setReadiness] = useState(0);
  const [timeEstimate, setTimeEstimate] = useState("N/A");
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [userSkillRatings, setUserSkillRatings] = useState<any>({});

  const navigate = useNavigate();
  const { user } = useAuth();

  // On mount, load user profile to get skill_ratings + fetch available careers
  useEffect(() => {
    async function init() {
      // Try to load user's skill_ratings from profile
      let ratings: any = {};
      if (user) {
        try {
          const profileRes = await axios.get("http://localhost:5000/api/profile/me");
          ratings = profileRes.data?.skill_ratings || {};
          // Convert Map-like object if needed
          if (ratings && typeof ratings === "object") {
            const clean: any = {};
            for (const [k, v] of Object.entries(ratings)) {
              clean[k] = v;
            }
            ratings = clean;
          }
          setUserSkillRatings(ratings);
        } catch {
          console.log("No profile or skill_ratings found — continuing without");
        }
      }

      // Fetch available careers list via GET
      try {
        const res = await axios.get("http://localhost:8000/api/skill-gap/careers");
        const careers = res.data.careers || [];
        setAvailableCareers(careers);
        if (careers.length > 0) {
          setTargetRole(careers[0]);
        }
      } catch {
        console.error("Failed to load available careers");
      }
      setLoading(false);
    }
    init();
  }, [user]);

  // Whenever targetRole changes, fetch skill gap data
  useEffect(() => {
    if (!targetRole) return;

    async function fetchSkillGap() {
      try {
        const res = await axios.post("http://localhost:8000/api/skill-gap", {
          career: targetRole,
          skill_ratings: userSkillRatings
        });
        setSkillsList(res.data.skills || []);
        setReadiness(res.data.readiness || 0);
        setTimeEstimate(res.data.time_estimate || "N/A");
        setResources(res.data.resources || []);
      } catch (e) {
        console.error("Error fetching skill gap data", e);
      }
    }
    fetchSkillGap();
  }, [targetRole, userSkillRatings]);

  if (loading) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-foreground animate-pulse">Loading skill data...</p>
      </div>
    );
  }

  return (
    <div className="w-full py-12 px-6">
      <div className="max-w-7xl mx-auto relative">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute -top-6 left-0 p-2 text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="mb-8 mt-4">
          <h1 className="text-3xl text-foreground font-medium mb-1">Skill Gap Analyzer</h1>
          <p className="text-sm text-muted-foreground">Compare your skills against what's required for your target role</p>
        </div>

        {/* Role Selection */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="p-5 rounded-xl bg-card border border-border">
            <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wider">Target Career</label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg bg-card border border-border text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
            >
              {availableCareers.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="p-5 rounded-xl bg-card border border-border flex flex-col items-center justify-center">
            <div className="text-xs text-muted-foreground mb-1">Overall Readiness</div>
            <div className="text-3xl font-medium text-foreground">{readiness}%</div>
            <div className="text-xs text-muted-foreground mt-1">{timeEstimate} to close gap</div>
            <div className="w-full h-1.5 bg-muted rounded-full mt-3 overflow-hidden">
              <div 
                className="h-full rounded-full transition-all duration-1000" 
                style={{ width: `${readiness}%`, backgroundColor: readiness >= 70 ? '#1D9E75' : readiness >= 40 ? '#EF9F27' : '#E24B4A' }} 
              />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Skill Comparison */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-sm font-medium text-foreground">Skill comparison — {targetRole}</h2>
            
            <div className="space-y-3">
              {skillsList.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="p-4 rounded-xl bg-card border border-border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">{skill.name}</span>
                    <span className="text-xs text-muted-foreground">{skill.current} / {skill.required}</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden relative">
                    <div className="h-full rounded-full opacity-20" style={{ width: `${skill.required}%`, backgroundColor: skill.color }} />
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.current}%` }}
                      transition={{ delay: 0.3 + index * 0.03, duration: 0.5 }}
                      className="h-full rounded-full absolute top-0 left-0" 
                      style={{ backgroundColor: skill.color }} 
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-[10px] text-muted-foreground">{skill.category}</span>
                    {skill.gap > 0 ? (
                      <span className="text-[10px] font-medium" style={{ color: skill.color }}>
                        Gap: {skill.gap} pts
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium text-success">✓ Met</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Resources Sidebar */}
          <div className="space-y-6">
            {/* Readiness Ring */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-indigo-500/20 border border-primary/30">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-5 h-5 text-primary" />
                <h3 className="text-sm font-medium text-foreground">Readiness Score</h3>
              </div>
              
              <div className="relative w-32 h-32 mx-auto mb-3">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="10" fill="none" className="text-muted" />
                  <circle
                    cx="64" cy="64" r="56"
                    stroke="url(#sg-gradient)"
                    strokeWidth="10"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - readiness / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="sg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4F8EF7" />
                      <stop offset="100%" stopColor="#9D7FF7" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-medium text-primary">{readiness}%</span>
                  <span className="text-[10px] text-muted-foreground">Ready</span>
                </div>
              </div>
              
              <p className="text-center text-foreground text-xs">
                Estimated gap closure: <span className="text-primary">{timeEstimate}</span>
              </p>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Recommended Resources</h3>
              <div className="space-y-2">
                {resources.map((r, index) => (
                  <motion.a
                    key={`${r.skill}-${r.name}`}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="block p-3 rounded-lg bg-card border border-border hover:border-primary transition-all group cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-all">
                        <Book className="w-4 h-4 text-primary group-hover:text-white transition-all" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-foreground text-xs mb-0.5 truncate">{r.name}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-success/20 text-success border border-success/20">
                            {r.skill}
                          </span>
                          <span className="text-[10px] text-muted-foreground">{r.weeks}w</span>
                          {r.free && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">Free</span>}
                        </div>
                      </div>
                      <ExternalLink className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <button 
              onClick={() => navigate("/chatbot")}
              className="w-full px-6 py-2.5 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-all flex items-center justify-center gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              Get Mentoring
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
