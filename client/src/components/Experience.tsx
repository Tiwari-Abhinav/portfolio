import { Card } from "@/components/ui/card";
import { Building2, Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Telecom Intern",
    company: "Power Grid Corporation of India Ltd.",
    location: "Lucknow, Uttar Pradesh",
    duration: "June 2025 – July 2025",
    responsibilities: [
      "Analyzed optical fiber communication protocols and signal routing maps to support network maintenance and troubleshooting activities",
      "Assisted senior technicians in monitoring and troubleshooting live network systems, helping to identify and resolve signal degradation issues",
      "Documented field-level observations and reported on network performance, applying theoretical knowledge to real-world infrastructure"
    ]
  },
  {
    role: "AI Intern",
    company: "Learners Galaxy",
    location: "Dehradun, Uttarakhand",
    duration: "March 2025 – May 2025",
    responsibilities: [
      "Developed \"Atomic,\" a voice-controlled desktop assistant, using Python to automate system-level tasks and enhance user accessibility",
      "Engineered custom voice commands to perform tasks like opening websites, playing media, and searching files",
      "Implemented AI-driven user interaction logic, improving task execution efficiency by automating multi-step processes"
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-experience-heading">
          <span className="text-primary">02.</span> Professional Experience
        </h2>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={index} 
              className="p-8 hover-elevate border-l-4 border-l-primary/50"
              data-testid={`card-experience-${index}`}
            >
              <div className="flex gap-6">
                <div className="hidden md:flex w-16 h-16 rounded-full bg-primary/10 items-center justify-center flex-shrink-0">
                  {index === 0 ? (
                    <Building2 className="w-8 h-8 text-primary" />
                  ) : (
                    <Briefcase className="w-8 h-8 text-primary" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-semibold" data-testid={`text-role-${index}`}>
                        {exp.role}
                      </h3>
                      <p className="text-lg text-muted-foreground" data-testid={`text-company-${index}`}>
                        {exp.company}
                      </p>
                      <p className="text-sm text-muted-foreground" data-testid={`text-location-${index}`}>
                        {exp.location}
                      </p>
                    </div>
                    <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-medium" data-testid={`text-duration-${index}`}>
                      {exp.duration}
                    </div>
                  </div>
                  
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex gap-3" data-testid={`text-responsibility-${index}-${idx}`}>
                        <span className="text-primary mt-1.5">•</span>
                        <span className="text-foreground">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
