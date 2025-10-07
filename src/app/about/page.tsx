import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Github, Linkedin, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-16">
        {/* Back button */}
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/" className="inline-flex items-center text-xl text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-0.5 hover:font-semibold hover:bg-muted/20 py-2 px-4 rounded-lg">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

          {/* Profile Section */}
          <div className="text-center mb-16">
            <Avatar className="w-32 h-32 mx-auto mb-8 ring-4 ring-primary/20">
              <AvatarImage src="/profile.svg" alt="Shiyun" />
              <AvatarFallback className="text-2xl font-zapf">S</AvatarFallback>
            </Avatar>
            
            <h1 className="text-4xl sm:text-5xl font-zapf mb-6">
              About Me
            </h1>
          </div>

          {/* Bio Section */}
          <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed">
            <p className="text-xl mb-8">
              I&apos;ve been a teacher, a tester, and now a software engineer — and through it all, I&apos;ve stayed curious about how things work (and why they sometimes don&apos;t).
            </p>
            
            <p className="text-xl mb-8">
              At my current startup, I&apos;m the lone developer navigating ambiguity, juggling trade-offs, and learning how to build systems that actually matter.
            </p>
            
            <p className="text-xl mb-12">
              Outside of code, I value reflection as much as execution. Writing helps me make sense of production accidents, design choices, and the strange poetry of debugging at 2am. I believe software is less about perfect solutions and more about the stories we tell through our choices.
            </p>
          </div>

          {/* Contact Section */}
          <div className="border-t border-border pt-12">
            <h2 className="text-2xl font-zapf mb-8 text-center">Let&apos;s Connect</h2>
            
            <div className="flex justify-center space-x-6">
              <Button asChild variant="outline" size="lg">
                <Link href="https://github.com/shiyun" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5 mr-2" />
                  GitHub
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg">
                <Link href="https://linkedin.com/in/shiyun" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5 mr-2" />
                  LinkedIn
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
