import { Card } from "@/components/ui/card";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "abhinavt464@gmail.com",
    href: "mailto:abhinavt464@gmail.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9140326618",
    href: "tel:+919140326618"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://linkedin.com/in/yourprofile"
  },
  {
    icon: Github,
    label: "GitHub",
    value: "View GitHub Profile",
    href: "https://github.com/yourusername"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-primary/5 to-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6" data-testid="text-contact-heading">
          <span className="text-primary">07.</span> Get In Touch
        </h2>
        
        <p className="text-xl text-muted-foreground mb-12" data-testid="text-contact-subtitle">
          Open to opportunities in AI/ML and software engineering
        </p>
        
        <div className="grid md:grid-cols-2 gap-6">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <a
                key={index}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                data-testid={`link-contact-${index}`}
              >
                <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left flex-1">
                      <div className="text-sm text-muted-foreground mb-1">
                        {contact.label}
                      </div>
                      <div className="font-medium text-foreground">
                        {contact.value}
                      </div>
                    </div>
                  </div>
                </Card>
              </a>
            );
          })}
        </div>
        
        <p className="mt-12 text-muted-foreground" data-testid="text-location">
          📍 Uttar Pradesh, India
        </p>
      </div>
    </section>
  );
}
