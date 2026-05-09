import React from "react";
import { FiCheckCircle, FiClock, FiStar, FiCpu } from "react-icons/fi";
import { FaInstagram, FaFacebook, FaYoutube, FaThreads } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import { Card, CardContent } from "@/components/ui/card";
import { InquiryForm } from "@/components/inquiry-form";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    title: "Full-Stack Development",
    desc: "End-to-end engineering of complex web and mobile platforms using React, Next.js, and Node.js.",
    icon: FiCpu
  },
  {
    title: "UI/UX System Design",
    desc: "Creation of scalable, high-performance design systems and interactive prototypes.",
    icon: FiStar
  },
  {
    title: "MVP Implementation",
    desc: "Fast-tracked development for startups to get their product in front of users in record time.",
    icon: FiClock
  }
];

export default function SolutionPage() {
  return (
    <main className="relative min-h-screen bg-background pt-20 pb-16 px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/3 bg-primary/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Top Section: Header */}
        <div className="max-w-4xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6">
            <FiCpu className="size-3" />
            <span>Scale Your Vision</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-black tracking-tighter mb-8 uppercase leading-[0.85]">
            Custom <span className="text-muted-foreground">Engineering</span> <br />
            For High-Risk Ideas.
          </h1>
          <p className="text-xl text-muted-foreground font-medium leading-relaxed max-w-2xl">
            We create smooth, reliable digital experiences — from clean user interactions to powerful backend systems — so your business can grow without limits.
          </p>
        </div>

        {/* Inquiry Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="bg-card/30 backdrop-blur-sm border border-border/40 rounded-[2.5rem] p-10">
              <h3 className="text-xl font-black mb-8 tracking-tighter uppercase flex items-center gap-3">
                <div className="w-8 h-px bg-primary" />
                Our Process
              </h3>
              <div className="space-y-8">
                {[
                  { step: "01", title: "Discovery", desc: "Deep dive into your business goals and technical constraints." },
                  { step: "02", title: "Strategy", desc: "Detailed roadmap, architecture design, and UI prototypes." },
                  { step: "03", title: "Execution", desc: "Iterative development with bi-weekly updates." },
                  { step: "04", title: "Launch", desc: "Deployment, optimization, and seamless transition." }
                ].map((item, idx) => (
                  <div key={`process-step-${idx}-${item.title}`} className="flex gap-6 group">
                    <span className="text-2xl font-black text-muted-foreground/20 group-hover:text-primary transition-colors tabular-nums">{item.step}</span>
                    <div className="pt-1">
                      <h4 className="text-lg font-bold mb-1 tracking-tight group-hover:translate-x-1 transition-transform">{item.title}</h4>
                      <p className="text-muted-foreground text-xs font-medium leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Follow Me Section */}
        <div className="mt-24 pt-16 border-t border-border/20 text-center">
          <h2 className="text-sm font-black tracking-[0.3em] uppercase mb-10 text-muted-foreground">Connect Me</h2>
          
          <div className="flex justify-center gap-6">
            {[
              { icon: FaInstagram, label: "Instagram", url: "https://www.instagram.com/solo.risk?igsh=dTdrbHd6NjBpbm5p", color: "hover:text-[#E4405F]" },
              { icon: FaThreads, label: "Threads", url: "https://www.threads.com/@solo.risk", color: "hover:text-foreground" },
              { icon: SiGmail, label: "Gmail", url: "mailto:hrithiksahni9@gmail.com", color: "hover:text-[#EA4335]" },
              { icon: FaYoutube, label: "YouTube", url: "https://youtube.com/@solo-risk?si=O_3oXIMwe6u4cyjN", color: "hover:text-[#FF0000]" },
              { icon: FaFacebook, label: "Facebook", url: "https://www.facebook.com/share/19s5NiPmWf/", color: "hover:text-[#1877F2]" }
            ].map((social, idx) => (
              <a 
                key={`social-${idx}`}
                href={social.url}
                target={social.label === "Gmail" ? "_self" : "_blank"}
                rel="noopener noreferrer"
                aria-label={social.label}
                className={cn(
                  "group size-16 rounded-full bg-secondary/20 border border-border/40 flex items-center justify-center transition-all duration-500 hover:scale-110 hover:bg-secondary/40 hover:border-primary/20",
                  social.color
                )}
              >
                <social.icon className="size-6 transition-transform duration-500 group-hover:rotate-12" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
