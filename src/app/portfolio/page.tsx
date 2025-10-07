import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Github, Code, Briefcase } from "lucide-react";

const projects = [
  {
    id: "startup-platform",
    title: "Startup Analytics Platform",
    description: "A comprehensive analytics dashboard built for early-stage startups to track user behavior, conversion funnels, and business metrics in real-time.",
    category: "Work",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    challenges: [
      "Handling high-volume data ingestion without impacting user experience",
      "Building real-time dashboards that scale to thousands of concurrent users",
      "Creating flexible data visualization components that work across different screen sizes"
    ],
    outcomes: [
      "Reduced data processing time by 60% through optimized database queries",
      "Achieved 99.9% uptime during peak traffic periods",
      "Enabled 15+ startups to make data-driven decisions with real-time insights"
    ],
    githubUrl: "https://github.com/shiyun/startup-analytics",
    demoUrl: "https://analytics-demo.shiyun.dev",
    imageUrl: "/project-analytics.png"
  }
];

export default function Portfolio() {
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
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-zapf mb-6">
              Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Projects that showcase my approach to building systems that actually matter.
            </p>
          </div>

          {/* Projects */}
          <div className="space-y-16">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover-lift">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Project Image */}
                  <div className="relative">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Code className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Project Screenshot</p>
                        <p className="text-sm text-muted-foreground/70">Coming Soon</p>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <Badge variant={project.category === "Work" ? "default" : "secondary"}>
                        {project.category === "Work" ? <Briefcase className="h-3 w-3 mr-1" /> : <Code className="h-3 w-3 mr-1" />}
                        {project.category}
                      </Badge>
                    </div>

                    <CardTitle className="text-3xl font-zapf mb-4">
                      {project.title}
                    </CardTitle>

                    <CardDescription className="text-lg mb-6 leading-relaxed">
                      {project.description}
                    </CardDescription>

                    {/* Tech Stack */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Tech Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <Badge key={tech} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Challenges */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Key Challenges</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {project.challenges.map((challenge, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-primary mr-2">•</span>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Outcomes */}
                    <div className="mb-8">
                      <h4 className="font-semibold mb-3">Outcomes</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {project.outcomes.map((outcome, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-primary mr-2">•</span>
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      <Button asChild>
                        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          View Code
                        </Link>
                      </Button>
                      <Button asChild variant="outline">
                        <Link href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Live Demo
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            {projects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No projects yet. Check back soon for examples of my work.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
