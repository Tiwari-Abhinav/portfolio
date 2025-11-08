import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" }
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-lg border-b shadow-sm" : "bg-transparent"
        }`}
        data-testid="navigation"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-xl font-bold"
              data-testid="button-logo"
            >
              <span className="text-primary">AT</span>
            </button>
            
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(item.href)}
                  className="text-sm text-foreground hover:text-primary transition-colors"
                  data-testid={`button-nav-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </button>
              ))}
              <a href="/ABHINAV-TIWARI-Resume.pdf" download>
                <Button 
                  size="sm"
                  variant="outline"
                  data-testid="button-nav-resume"
                >
                  Resume
                </Button>
              </a>
              <ThemeToggle />
            </div>
            
            <div className="md:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-background z-40 pt-20 px-6"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(item.href)}
                className="text-lg text-foreground hover:text-primary transition-colors py-2 text-left"
                data-testid={`button-mobile-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
            <a href="/ABHINAV-TIWARI-Resume.pdf" download>
              <Button 
                className="mt-4 w-full"
                variant="outline"
                data-testid="button-mobile-resume"
              >
                Download Resume
              </Button>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
