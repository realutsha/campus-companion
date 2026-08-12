import {
  Sparkles,
  Zap,
  Cpu,
  LayoutGrid,
  GraduationCap,
  Share2,
  MonitorSmartphone,
  Palette,
  GitBranch,
  Rocket,
  CheckCircle,
} from "lucide-react";

export default function PortfolioFeatures() {
  const features = [
    {
      number: "01",
      icon: Sparkles,
      title: "3D Hero Section",
      description: "Modern interactive visual elements to make a memorable first impression.",
      badge: null,
    },
    {
      number: "02",
      icon: Zap,
      title: "Smooth Animations",
      description: "Fast, GPU-friendly transitions and polished micro-interactions.",
      badge: null,
    },
    {
      number: "03",
      icon: Cpu,
      title: "Skills & Technologies",
      description: "Categorized showcase of your programming languages and technical tools.",
      badge: null,
    },
    {
      number: "04",
      icon: LayoutGrid,
      title: "Projects Showcase",
      description: "Interactive project cards highlighting features, live demos, and code repos.",
      badge: null,
    },
    {
      number: "05",
      icon: GraduationCap,
      title: "Education & Achievements",
      description: "Structured display of your university degree, coursework, and certificates.",
      badge: null,
    },
    {
      number: "06",
      icon: Share2,
      title: "Contact & Social Links",
      description: "One-click connection points to your LinkedIn, GitHub, email, and social profiles.",
      badge: null,
    },
    {
      number: "07",
      icon: MonitorSmartphone,
      title: "Fully Responsive",
      description: "Flawless mobile, tablet, laptop, and 4K desktop viewport adaptation.",
      badge: null,
    },
    {
      number: "08",
      icon: Palette,
      title: "Custom Design",
      description: "Personalized color palettes and layout adjustments tailored to your preference.",
      badge: null,
    },
    {
      number: "09",
      icon: GitBranch,
      title: "GitHub Setup",
      description: "Clean repository setup with proper commit history and documentation.",
      badge: "FREE",
    },
    {
      number: "10",
      icon: Rocket,
      title: "Vercel Deployment",
      description: "Live custom web link hosted on high-performance global edge networks.",
      badge: "FREE",
    },
    {
      number: "11",
      icon: CheckCircle,
      title: "Basic Revisions Included",
      description: "Prompt adjustments and feedback rounds before final handover.",
      badge: "INCLUDED",
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 border-t border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Build a Portfolio That Represents You.
          </h2>
          <p className="text-base sm:text-lg text-zinc-300">
            Everything you need to showcase your skills, projects, education and achievements professionally.
          </p>
        </div>

        {/* 11 Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="glass-panel glass-panel-hover rounded-xl p-5 flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    {item.badge ? (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        {item.badge}
                      </span>
                    ) : (
                      <span className="text-xs font-mono text-zinc-500">{item.number}</span>
                    )}
                  </div>
                  <h3 className="font-semibold text-base text-white mb-1.5">{item.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
