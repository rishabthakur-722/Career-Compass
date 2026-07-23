import { Navbar } from "../components/navbar";
import { Link } from "react-router";
import { motion } from "motion/react";
import { 
  Brain, 
  FileText, 
  MessageSquare, 
  Target, 
  LayoutDashboard,
  Users,
  Briefcase,
  TrendingUp,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(#1C4ED8 1px, transparent 1px), linear-gradient(90deg, #1C4ED8 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        
        {/* Soft Background Accents */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto relative z-10 pt-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">AI-Powered Career Guidance</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-[1.15] text-slate-900 tracking-tight">
                Unlock Your Potential.<br />
                <span className="text-primary">
                  Land Your Dream Job.
                </span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
                The ultimate platform for BTech students. Discover personalized career paths, master new skills, and get your resume perfectly tuned with our AI Mentor.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link 
                  to="/assessment"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
                >
                  Take Free Assessment
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a 
                  href="#how-it-works"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:border-slate-300 hover:bg-slate-50 transition-all text-center"
                >
                  See How It Works
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="mt-10 flex items-center gap-4 text-sm font-medium text-slate-500">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                       <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}&backgroundColor=e2e8f0`} alt="Avatar" />
                    </div>
                  ))}
                </div>
                <p>Join <span className="text-slate-900 font-bold">10,000+</span> students</p>
              </div>
            </motion.div>

            {/* Right Side Illustration/Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-indigo-500/20 rounded-3xl transform rotate-3 scale-105" />
                <div className="absolute inset-0 bg-white border border-slate-200 shadow-2xl rounded-3xl p-6 flex flex-col gap-4 transform -rotate-2">
                  <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Match Found</h3>
                      <p className="text-sm text-slate-500">92% Compatibility</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-3/4 bg-slate-100 rounded-full" />
                    <div className="h-2 w-1/2 bg-slate-100 rounded-full" />
                    <div className="h-2 w-5/6 bg-slate-100 rounded-full" />
                  </div>
                  <div className="mt-auto pt-4 flex gap-2">
                    <div className="flex-1 py-2 bg-success/10 text-success text-center font-medium rounded-lg text-sm">Skills Verified</div>
                    <div className="flex-1 py-2 bg-primary/10 text-primary text-center font-medium rounded-lg text-sm">Resume Ready</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              One Platform. Infinite Possibilities.
            </h2>
            <p className="text-lg text-slate-600">
              Everything you need to navigate your career from campus to corporate, powered by industry-leading AI models.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Your Journey Starts Here
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Follow our proven 4-step framework to transition from a confused student to a confident professional.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="relative text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 border-4 border-white shadow-md flex items-center justify-center mb-6 relative z-10">
                  <span className="text-xl font-bold text-primary">{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm">{step.description}</p>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 border-t-2 border-dashed border-slate-200 -z-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-primary rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/30">
            {/* Shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
                Ready to accelerate your career?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-10 max-w-2xl mx-auto">
                Join thousands of students who are already using CareerCompass to navigate their technical careers. It's free to start.
              </p>
              <Link 
                to="/signup"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary font-bold hover:bg-slate-50 transition-all hover:scale-105 shadow-lg"
              >
                Create Free Account
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12 px-6 text-center text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-bold text-slate-900">CareerCompass</span>
          </div>
          <p>© {new Date().getFullYear()} CareerCompass. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    title: "AI Career Assessment",
    description: "Take our comprehensive test and let our machine learning models predict the technical roles you're most likely to succeed in.",
    icon: Brain,
  },
  {
    title: "Smart Resume Analyzer",
    description: "Upload your resume and get instant feedback on ATS compatibility, missing keywords, and structural improvements.",
    icon: FileText,
  },
  {
    title: "24/7 AI Mentor Chatbot",
    description: "Got a question about an interview or a tech stack? Chat with our specialized AI mentor anytime, anywhere.",
    icon: MessageSquare,
  },
  {
    title: "Skill Gap Analysis",
    description: "Compare your current skills against your dream role. Get a personalized roadmap of courses to bridge the gap.",
    icon: Target,
  },
  {
    title: "Interactive Dashboard",
    description: "Track your assessment scores, monitor your resume improvements, and manage your career milestones in one place.",
    icon: LayoutDashboard,
  },
  {
    title: "Curated Learning Paths",
    description: "Stop guessing what to learn next. Get direct links to top-rated courses for exactly the skills you're missing.",
    icon: TrendingUp,
  },
];

const steps = [
  {
    title: "Sign Up",
    description: "Create your free profile in under 2 minutes."
  },
  {
    title: "Take Assessment",
    description: "Answer questions about your skills and interests."
  },
  {
    title: "Discover Paths",
    description: "Explore AI-recommended roles tailored to you."
  },
  {
    title: "Bridge The Gap",
    description: "Follow the master plan to acquire missing skills."
  },
];
