import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Camera, Mic } from "lucide-react";

const projects = [
  {
    title: "FaceCard – Smart Attendance App",
    description: "Developed a smart attendance web application using Python, Flask, and dlib/face-recognition libraries to automate student check-in. Engineered a real-time facial identification system to scan and match student faces against a class database, eliminating manual entry.",
    icon: Camera,
    tech: ["Python", "Flask", "dlib", "face-recognition"],
    gradient: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "AtomicAI – Voice Controlled Assistant",
    description: "Built a Python-based voice assistant to recognize commands and automate desktop tasks (e.g., open websites, play media). Implemented AI-driven user interaction logic to enhance task execution efficiency and user accessibility.",
    icon: Mic,
    tech: ["Python", "Voice Recognition", "Desktop Automation", "AI"],
    gradient: "from-purple-500/20 to-pink-500/20"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-projects-heading">
          <span className="text-primary">05.</span> Featured Projects
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Card 
                key={index} 
                className="overflow-hidden hover-elevate group"
                data-testid={`card-project-${index}`}
              >
                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                  <Icon className="w-24 h-24 text-primary/60" />
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3" data-testid={`text-project-title-${index}`}>
                    {project.title}
                  </h3>
                  
                  <p className="text-foreground mb-4" data-testid={`text-project-description-${index}`}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="outline"
                        className="border-primary/50 text-primary"
                        data-testid={`badge-tech-${index}-${techIndex}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    className="gap-2"
                    data-testid={`button-view-project-${index}`}
                  >
                    View Details <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
