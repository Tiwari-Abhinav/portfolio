import { Github, Linkedin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="space-y-6">
          <p className="text-xl text-muted-foreground font-medium" data-testid="text-greeting">
            Hi, I'm
          </p>
          
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight" data-testid="text-name">
            ABHINAV TIWARI
          </h1>
          
          <p className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent" data-testid="text-title">
            Electronics & Communication Engineer | AI/ML Enthusiast
          </p>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-tagline">
            Building intelligent systems through code and innovation
          </p>
          
          <div className="flex gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary/80"
              onClick={() => scrollToSection('projects')}
              data-testid="button-view-work"
            >
              View My Work
            </Button>
            <a href="/ABHINAV-TIWARI-Resume.pdf" download>
              <Button 
                size="lg" 
                variant="outline"
                data-testid="button-download-resume"
              >
                Download Resume
              </Button>
            </a>
          </div>
          
          <div className="flex gap-4 justify-center pt-6">
            <a 
              href="https://github.com/yourusername" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover-elevate active-elevate-2 p-3 rounded-lg border bg-card"
              data-testid="link-github"
              title="GitHub Profile"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://linkedin.com/in/yourprofile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover-elevate active-elevate-2 p-3 rounded-lg border bg-card"
              data-testid="link-linkedin"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
      
      <button 
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        data-testid="button-scroll-down"
      >
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </button>
    </section>
  );
}
