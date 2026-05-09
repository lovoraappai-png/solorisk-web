import React from "react";
import { FiUsers, FiGlobe, FiStar } from "react-icons/fi";
import { FaInstagram, FaFacebook, FaYoutube, FaThreads } from "react-icons/fa6";
import { Card, CardContent } from "@/components/ui/card";
import { AboutHero } from "@/components/about-hero";
import { cn } from "@/lib/utils";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background pt-20 pb-16 px-6">
      <div className="container mx-auto max-w-7xl">
        <AboutHero />

        {/* Pillars Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { icon: FiGlobe, title: "Global Ready", desc: "We build digital products designed to work smoothly for users around the world." },
            { icon: FiUsers, title: "People First", desc: "Good technology feels simple. Every design choice is made to improve the user experience." },
            { icon: FiStar, title: "High Quality Always", desc: "We focus on details, performance, and polish — because great products should never feel average." }
          ].map((pillar, idx) => (
            <Card key={`pillar-${idx}`} className="rounded-[2.5rem] border-border/40 p-2 transition-all hover:bg-secondary/10 group shadow-none">
              <CardContent className="p-6">
                <div className="size-12 rounded-2xl bg-secondary flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transition-all duration-300 mb-6">
                  <pillar.icon className="size-5" />
                </div>
                <h3 className="text-xl font-black mb-3 tracking-tighter uppercase">{pillar.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">{pillar.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Quote Section */}
        <div className="text-center max-w-4xl mx-auto border-t border-border/20 pt-16 mt-16">
          <p className="text-2xl md:text-3xl font-black tracking-tight leading-snug italic mb-4 text-foreground/80">
            &quot;The magic you are looking for is in the work you are avoiding.&quot;
          </p>
          <p className="text-base font-bold">
            — Rik Risk <span className="text-muted-foreground font-medium text-xs ml-2">( Founder & Visionary )</span>
          </p>
        </div>

        {/* Follow Me Section */}
        <div className="mt-24 pt-16 border-t border-border/20 text-center">
          <h2 className="text-sm font-black tracking-[0.3em] uppercase mb-10 text-muted-foreground">Follow Solo Risk.</h2>
          
          <div className="flex justify-center gap-6">
            {[
              { icon: FaInstagram, label: "Instagram", url: "https://www.instagram.com/solo.risk?igsh=dTdrbHd6NjBpbm5p", color: "hover:text-[#E4405F]" },
              { icon: FaThreads, label: "Threads", url: "https://www.threads.com/@solo.risk", color: "hover:text-foreground" },
              { icon: FaYoutube, label: "YouTube", url: "https://youtube.com/@solo-risk?si=O_3oXIMwe6u4cyjN", color: "hover:text-[#FF0000]" },
              { icon: FaFacebook, label: "Facebook", url: "https://www.facebook.com/share/19s5NiPmWf/", color: "hover:text-[#1877F2]" }
            ].map((social, idx) => (
              <a 
                key={`social-${idx}`}
                href={social.url}
                target="_blank"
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
