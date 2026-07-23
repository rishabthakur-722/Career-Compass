import { Link } from "react-router";
import {
  ClipboardList,
  FileText,
  Target,
  MessageSquare,
  TrendingUp,
  Award,
  CheckCircle2,
  ChevronRight,
  Code,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../context/auth-context";
import { useEffect, useState } from "react";
import axios from "axios";

export function Dashboard() {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState<any>(null);
  const [careerResult, setCareerResult] = useState<any>(null);

  useEffect(() => {
    async function fetchProfile() {
      if (user) {
        try {
          const res = await axios.get("http://localhost:5000/api/profile/me");
          setProfileData(res.data);
        } catch (err) {
          console.error("No profile found or error fetching");
        }
      }
    }
    fetchProfile();
  }, [user]);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  const skillCount = profileData?.skills?.length || 0;
  const hasAssessment = !!profileData;
  const targetCareer = profileData?.targetCareer;
  const topMatch = profileData?.recommendedCareers?.[0];

  return (
    <div className="p-6 pb-20 space-y-5">
      {/* Welcome + Badge */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-foreground">{getGreeting()}, {user?.name || "Guest"}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Here's your career progress overview</p>
        </div>
        <div className="flex items-center gap-2">
          {profileData?.education && (
            <span className="text-xs px-3 py-1.5 rounded-full bg-muted border border-border text-muted-foreground">
              {profileData.education}
            </span>
          )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Career match score" value={targetCareer ? "Primary" : (hasAssessment ? "91%" : "N/A")} sub={targetCareer || (hasAssessment ? "Match Found" : "Take Test")} pct={hasAssessment ? 91 : 0} color="#378ADD" />
        <StatCard label="Resume ATS score" value="N/A" sub="Upload to check" pct={0} color="#1D9E75" />
        <StatCard label="Skill readiness" value={skillCount > 0 ? `${Math.min(skillCount * 10, 100)}%` : "N/A"} sub={skillCount > 0 ? `${skillCount} skills rated` : "Rate your skills"} pct={Math.min(skillCount * 10, 100)} color="#EF9F27" />
        <StatCard label="Chatbot sessions" value="0" sub="Ask a question" pct={0} color="#7F77DD" />
      </div>

      {/* Mid Row: Career Recommendation + Skill Gap Preview */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Career Recommendation Card */}
        <div className="p-5 rounded-xl bg-card border border-border">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-foreground">Career recommendation</span>
            <Link to="/assessment" className="text-xs text-primary hover:underline">Retake test ↗</Link>
          </div>

          {(targetCareer || hasAssessment) ? (
            <>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-base font-medium text-foreground">{targetCareer || "Assess Your Career"}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {targetCareer ? "Your Selected Path" : "View Recommendations"}
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <ConfBar label="Target Path" pct={targetCareer ? 100 : 91} color="#378ADD" />
                {profileData?.recommendedCareers?.slice(0, 2).map((c: any) => (
                  <ConfBar key={c.title} label={c.title} pct={c.confidence} color="#1D9E75" />
                ))}
              </div>

              <div className="pt-3 border-t border-border">
                <div className="text-xs text-muted-foreground mb-2">Alternative paths</div>
                <div className="space-y-1.5">
                  {profileData?.recommendedCareers?.slice(2, 5).map((c: any, i: number) => (
                    <AltItem key={c.title} rank={i + 1} name={c.title} pct={`${c.confidence}%`} />
                  ))}
                  {!profileData?.recommendedCareers?.length && (
                    <>
                      <AltItem rank={1} name="NLP Engineer" pct="58%" />
                      <AltItem rank={2} name="DevOps Engineer" pct="52%" />
                      <AltItem rank={3} name="Product Manager" pct="44%" />
                    </>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <ClipboardList className="w-10 h-10 text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground mb-3">Take the career assessment to get your AI recommendation</p>
              <Link to="/assessment" className="px-4 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-all">
                Start Assessment
              </Link>
            </div>
          )}
        </div>

        {/* Skill Gap Preview Card */}
        <div className="p-5 rounded-xl bg-card border border-border">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-foreground">Skill gap — {targetCareer || "Global"}</span>
            <Link to="/skill-gap" className="text-xs text-primary hover:underline">Full analysis ↗</Link>
          </div>

          {skillCount > 0 ? (
            <>
              <div className="space-y-3">
                {profileData?.skills?.slice(0, 6).map((skill: string) => (
                  <SkillBar 
                    key={skill}
                    name={skill} 
                    current={profileData.skill_ratings?.[skill]?.score || 50} 
                    required={85} 
                    color="#378ADD" 
                  />
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Overall readiness</span>
                <span className="text-sm font-medium text-amber-500">
                  {Math.round((skillCount / 10) * 100)}% · Analysis based on {skillCount} skills
                </span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Target className="w-10 h-10 text-muted-foreground mb-3" />
              <p className="text-sm text-muted-foreground mb-3">Rate your skills in the career test to see your gap analysis</p>
              <Link to="/assessment" className="px-4 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-all">
                Take Assessment
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Activity, Roadmap, Trending */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Recent Activity */}
        <div className="p-5 rounded-xl bg-card border border-border">
          <div className="text-sm font-medium text-foreground mb-4">Recent activity</div>
          <div className="space-y-0">
            <ActivityItem color="#378ADD" text="Career assessment completed" time="Today" />
            <ActivityItem color="#1D9E75" text="Resume analyzed · ATS 72%" time="Yesterday" />
            <ActivityItem color="#7F77DD" text="Chatbot session — career query" time="2 days ago" />
            <ActivityItem color="#EF9F27" text="Skill gap analyzed" time="3 days ago" />
          </div>
        </div>

        {/* Roadmap Progress */}
        <div className="p-5 rounded-xl bg-card border border-border">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-foreground">Roadmap progress</span>
            <Link to="/chatbot" className="text-xs text-primary hover:underline">View full ↗</Link>
          </div>
          <div className="space-y-0">
            <RoadItem status="done" label="Python & Math foundation" sub="NumPy, Pandas, Statistics · Completed" />
            <RoadItem status="active" label="ML algorithms" sub="Scikit-learn, Kaggle EDA · In progress" />
            <RoadItem status="todo" label="Deep learning" sub="TensorFlow, CNNs, PyTorch" />
            <RoadItem status="todo" label="MLOps & deployment" sub="Docker, FastAPI, cloud deploy" />
            <RoadItem status="todo" label="Portfolio & placement prep" sub="2 projects, resume, mock interviews" last />
          </div>
        </div>

        {/* Trending Careers */}
        <div className="p-5 rounded-xl bg-card border border-border">
          <div className="text-sm font-medium text-foreground mb-4">Trending in CSE</div>
          <div className="space-y-0">
            {TRENDING.map((t, i) => (
              <div key={t.name} className="flex items-center gap-2.5 py-2 border-b border-border last:border-b-0">
                <span className="text-xs text-muted-foreground w-4">{i + 1}</span>
                <span className="text-xs text-foreground flex-1">{t.name}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                  t.tag === 'Hot' ? 'bg-destructive/10 text-destructive' :
                  t.tag === 'Rising' ? 'bg-amber-500/10 text-amber-500' :
                  'bg-muted text-muted-foreground'
                }`}>{t.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Subcomponents

function StatCard({ label, value, sub, pct, color }: { label: string; value: string; sub: string; pct: number; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl bg-card border border-border"
    >
      <div className="text-xs text-muted-foreground mb-2">{label}</div>
      <div className="text-xl font-medium text-foreground leading-none">{value}</div>
      <div className="text-xs text-muted-foreground mt-1.5">{sub}</div>
      <div className="h-0.5 bg-muted rounded-full mt-2.5 overflow-hidden">
        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </motion.div>
  );
}

function ConfBar({ label, pct, color }: { label: string; pct: number; color: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="text-xs text-muted-foreground w-20 flex-shrink-0">{label}</span>
      <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-xs font-medium w-8 text-right" style={{ color }}>{pct}%</span>
    </div>
  );
}

function AltItem({ rank, name, pct }: { rank: number; name: string; pct: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-[10px] text-muted-foreground flex-shrink-0">{rank}</span>
      <span className="text-xs text-foreground flex-1">{name}</span>
      <span className="text-xs font-medium text-primary">{pct}</span>
    </div>
  );
}

function SkillBar({ name, current, required, color }: { name: string; current: number; required: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-xs text-foreground">{name}</span>
        <span className="text-[10px] text-muted-foreground">{current} / {required}</span>
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden relative">
        <div className="h-full rounded-full opacity-20" style={{ width: `${required}%`, backgroundColor: color }} />
        <div className="h-full rounded-full absolute top-0 left-0" style={{ width: `${current}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function ActivityItem({ color, text, time }: { color: string; text: string; time: string }) {
  return (
    <div className="flex items-start gap-2.5 py-2 border-b border-border last:border-b-0">
      <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: color }} />
      <div>
        <div className="text-xs text-foreground leading-relaxed">{text}</div>
        <div className="text-[10px] text-muted-foreground mt-0.5">{time}</div>
      </div>
    </div>
  );
}

function RoadItem({ status, label, sub, last }: { status: 'done' | 'active' | 'todo'; label: string; sub: string; last?: boolean }) {
  return (
    <div className="flex gap-3 pb-3 relative">
      {!last && <div className="absolute left-[10px] top-[22px] bottom-0 w-px bg-border" />}
      <div className={`w-[22px] h-[22px] rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-medium z-10
        ${status === 'done' ? 'bg-success/20 text-success' :
          status === 'active' ? 'bg-primary/20 text-primary border-[1.5px] border-primary' :
          'bg-muted text-muted-foreground'
        }`}>
        {status === 'done' ? '✓' : status === 'active' ? '●' : '○'}
      </div>
      <div>
        <div className="text-xs font-medium text-foreground">{label}</div>
        <div className="text-[10px] text-muted-foreground mt-0.5">{sub}</div>
      </div>
    </div>
  );
}

const TRENDING = [
  { name: "ML Engineer / AI Researcher", tag: "Hot" },
  { name: "Full Stack Developer", tag: "Hot" },
  { name: "Cloud Architect / DevOps", tag: "Rising" },
  { name: "Cybersecurity Analyst", tag: "Rising" },
  { name: "NLP / Conversational AI", tag: "Rising" },
  { name: "Software Dev Engineer", tag: "Stable" },
  { name: "Product Manager", tag: "Stable" },
];
