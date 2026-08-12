import { MousePointerClick, MessageSquare, CheckCircle2 } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Choose",
      description: "Choose the service you need from our student-tailored packages.",
      icon: MousePointerClick,
    },
    {
      number: "02",
      title: "Order",
      description: "Click Order Now and contact me directly on Telegram with pre-filled details.",
      icon: MessageSquare,
    },
    {
      number: "03",
      title: "Get It Done",
      description: "Send your requirements and discuss the details directly in chat.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 border-t border-white/5 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Eyebrow & Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold font-bangla mb-4">
            মাত্র ৩ ধাপে
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            How It Works
          </h2>
          <p className="text-base sm:text-lg text-zinc-300">
            A frictionless ordering process designed for speed and clarity.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="glass-panel glass-panel-hover rounded-2xl p-7 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-mono font-extrabold text-emerald-400">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
