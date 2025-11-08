import { Card } from "@/components/ui/card";
import { User } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-about-heading">
          <span className="text-primary">01.</span> About Me
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1 flex justify-center">
            <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/20 flex items-center justify-center">
              <User className="w-32 h-32 text-primary/40" />
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <p className="text-lg text-foreground" data-testid="text-about-intro">
              Hello! I'm Abhinav Tiwari, a passionate Electronics & Communication Engineering student 
              with a strong foundation in AI/ML and software development. Currently pursuing my B.Tech 
              at University of Lucknow with a CGPA of 8.1, I'm dedicated to building innovative solutions 
              that bridge hardware and intelligent software systems.
            </p>
            
            <p className="text-lg text-foreground" data-testid="text-about-experience">
              My journey includes hands-on experience at Power Grid Corporation of India Ltd., where I 
              worked with optical fiber communication protocols and network troubleshooting. I've also 
              developed AI-powered applications during my internship at Learners Galaxy, creating voice-controlled 
              systems that automate complex tasks.
            </p>
            
            <p className="text-lg text-foreground" data-testid="text-about-goal">
              I'm continuously learning and staying updated with the latest trends in AI, ML, and telecommunications. 
              My goal is to leverage my technical skills to create impactful solutions in intelligent automation 
              and communication systems.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-6">
              <Card className="p-6 text-center hover-elevate">
                <div className="text-4xl font-bold text-primary" data-testid="text-stat-gpa">8.1</div>
                <div className="text-sm text-muted-foreground mt-2">GPA</div>
              </Card>
              
              <Card className="p-6 text-center hover-elevate">
                <div className="text-4xl font-bold text-primary" data-testid="text-stat-internships">2</div>
                <div className="text-sm text-muted-foreground mt-2">Internships</div>
              </Card>
              
              <Card className="p-6 text-center hover-elevate">
                <div className="text-4xl font-bold text-primary" data-testid="text-stat-projects">5+</div>
                <div className="text-sm text-muted-foreground mt-2">Projects</div>
              </Card>
              
              <Card className="p-6 text-center hover-elevate">
                <div className="text-4xl font-bold text-primary" data-testid="text-stat-certs">3</div>
                <div className="text-sm text-muted-foreground mt-2">Certifications</div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
