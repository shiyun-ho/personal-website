"use client";

import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, BookOpen, Briefcase } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [isJourneyVisible, setIsJourneyVisible] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const heroRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const heroHeight = heroRef.current?.offsetHeight || 0;
      const journeyTop = journeyRef.current?.offsetTop || 0;
      
      // Determine scroll direction
      setIsScrollingDown(currentScrollY > lastScrollY.current);
      lastScrollY.current = currentScrollY;
      
      // Check if journey section is in view
      const journeyVisible = currentScrollY > journeyTop - window.innerHeight * 0.5;
      setIsJourneyVisible(journeyVisible);
      
      // Check if hero section is still visible
      const heroVisible = currentScrollY < heroHeight * 0.8;
      setIsHeroVisible(heroVisible);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section with Constrained Animation */}
        <section 
          ref={heroRef}
          className={`relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden transition-all duration-800 ${
            isScrollingDown && !isHeroVisible ? 'hero-transition-out' : 
            !isScrollingDown && isHeroVisible ? 'hero-transition-in' : ''
          }`}
        >
          {/* Animated Background - Only in Hero Section */}
          <div className={`absolute inset-0 -z-10 transition-all duration-800 ${
            isScrollingDown && !isHeroVisible ? 'background-transition-out' : 
            !isScrollingDown && isHeroVisible ? 'background-transition-in' : ''
          }`}>
            {/* Base gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10"></div>
            
            {/* Floating orbs with white colors and enhanced movement */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-orbit-slow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/15 rounded-full blur-3xl animate-orbit-medium"></div>
            <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-white/25 rounded-full blur-2xl animate-orbit-fast"></div>
            
            {/* Additional smaller particles with white */}
            <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-white/20 rounded-full blur-xl animate-wave-slow delay-1000"></div>
            <div className="absolute bottom-1/3 left-1/3 w-40 h-40 bg-white/15 rounded-full blur-2xl animate-wave-medium delay-500"></div>
            <div className="absolute top-3/4 left-1/2 w-24 h-24 bg-white/30 rounded-full blur-lg animate-pulse-float delay-700"></div>
            
            {/* Extra moving orbs for more dynamic effect */}
            <div className="absolute top-1/6 right-1/6 w-48 h-48 bg-white/10 rounded-full blur-2xl animate-spiral-slow"></div>
            <div className="absolute bottom-1/6 left-1/6 w-36 h-36 bg-white/18 rounded-full blur-xl animate-drift-medium"></div>
            
            {/* Additional floating orbs with varied movements */}
            <div className="absolute top-1/5 left-1/5 w-28 h-28 bg-white/12 rounded-full blur-lg animate-float-slow delay-2000"></div>
            <div className="absolute bottom-1/5 right-1/5 w-44 h-44 bg-white/16 rounded-full blur-2xl animate-drift-slow delay-1500"></div>
            <div className="absolute top-2/3 left-1/6 w-20 h-20 bg-white/22 rounded-full blur-md animate-pulse-float delay-3000"></div>
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-zapf font-medium leading-tight mb-6 animate-fade-in">
              I wrestle with complex systems and ambiguous problems—then pause to reflect on why the code works (or doesn&apos;t).
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 animate-slide-up">
              Turning uncertainty into results is what I do best.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button asChild size="lg" className="text-lg px-8 py-6 hover-lift hover-glow group">
                <Link href="/about" className="flex items-center">
                  Learn More About Me
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="text-lg px-8 py-6 hover-lift hover-glow group">
                <Link href="/portfolio" className="flex items-center">
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Quick Navigation - No Animation Background */}
        <section 
          ref={journeyRef}
          className={`py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 transition-all duration-800 ${
            isJourneyVisible && isScrollingDown ? 'journey-transition-up' : 
            !isJourneyVisible && !isScrollingDown ? 'journey-transition-down' : ''
          }`}
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-zapf text-center mb-16">
              Explore My Journey
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Link href="/about" className="group animate-slide-in-left">
                <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover-lift hover-glow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Code className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="text-xl font-zapf mb-4 group-hover:text-primary transition-colors duration-300">About</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    Discover my journey from teacher to tester to startup engineer, and the philosophy that drives my work.
                  </p>
                </div>
              </Link>

              <Link href="/blog" className="group animate-slide-up">
                <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover-lift hover-glow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <BookOpen className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="text-xl font-zapf mb-4 group-hover:text-primary transition-colors duration-300">Blog</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    Reflections on production accidents, startup lessons, and the strange poetry of debugging at 2am.
                  </p>
                </div>
              </Link>

              <Link href="/portfolio" className="group animate-slide-in-right">
                <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover-lift hover-glow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Briefcase className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="text-xl font-zapf mb-4 group-hover:text-primary transition-colors duration-300">Portfolio</h3>
                  <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    Projects that showcase my approach to building systems that actually matter.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}