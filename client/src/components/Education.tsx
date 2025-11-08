import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12" data-testid="text-education-heading">
          <span className="text-primary">03.</span> Education
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 hover-elevate" data-testid="card-education-main">
            <div className="flex gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2" data-testid="text-degree">
                  B.Tech in Electronics & Communication
                </h3>
                <p className="text-lg text-muted-foreground" data-testid="text-university">
                  University of Lucknow
                </p>
                <p className="text-sm text-muted-foreground" data-testid="text-location">
                  Lucknow, India
                </p>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm text-muted-foreground">Expected Graduation:</span>
                <Badge variant="outline" className="text-primary border-primary" data-testid="text-year">
                  2027
                </Badge>
              </div>
              
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 rounded-lg">
                <div className="text-sm text-muted-foreground mb-1">Current GPA</div>
                <div className="text-4xl font-bold text-primary" data-testid="text-gpa">8.1</div>
              </div>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground mb-3">Relevant Coursework:</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" data-testid="badge-course-0">C Programming</Badge>
                <Badge variant="secondary" data-testid="badge-course-1">Data Structures & Algorithms</Badge>
              </div>
            </div>
          </Card>
          
          <Card className="p-8 hover-elevate" data-testid="card-education-additional">
            <div className="flex gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold mb-2" data-testid="text-course-title">
                  AI/ML Using Python
                </h3>
                <p className="text-lg text-muted-foreground" data-testid="text-course-provider">
                  Indian Institute of Technology Madras
                </p>
                <p className="text-sm text-muted-foreground">SWAYAM-Plus Course</p>
              </div>
            </div>
            
            <p className="text-foreground" data-testid="text-course-description">
              Comprehensive certification program covering machine learning fundamentals, 
              neural networks, and practical applications of AI using Python. Gained hands-on 
              experience with data preprocessing, model building, and visualization techniques.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
