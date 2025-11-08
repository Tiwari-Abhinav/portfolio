import { Card } from "@/components/ui/card";
import { Award, Trophy, Briefcase } from "lucide-react";

const achievements = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    icon: Award,
    date: "2025",
    description: "Certified in AI fundamentals and Oracle Cloud Infrastructure capabilities"
  },
  {
    title: "JPMorgan Chase & Co. Software Engineering Job Simulation",
    icon: Briefcase,
    date: "October 2025",
    description: "Completed software engineering simulation via Forage"
  },
  {
    title: "Code Jam Hackathon 2025 - 6th Place",
    icon: Trophy,
    date: "2025",
    description: "Secured 6th rank out of 100+ participants in competitive coding hackathon"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-certifications-heading">
          <span className="text-primary">06.</span> Certifications & Achievements
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <Card 
                key={index} 
                className="p-6 hover-elevate text-center"
                data-testid={`card-achievement-${index}`}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-lg font-semibold mb-2" data-testid={`text-achievement-title-${index}`}>
                  {achievement.title}
                </h3>
                
                <p className="text-sm text-primary font-medium mb-3" data-testid={`text-achievement-date-${index}`}>
                  {achievement.date}
                </p>
                
                <p className="text-sm text-muted-foreground" data-testid={`text-achievement-description-${index}`}>
                  {achievement.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
