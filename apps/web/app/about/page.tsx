import React from "react";
import { FiUsers, FiGlobe, FiStar } from "react-icons/fi";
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

      </div>
    </main>
  );
}
