import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Twitter, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-24 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-95" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
      
      {/* Floating orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-glow" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready for Data You'll Love?
          </h2>
          <p className="text-xl text-white/80 mb-10 font-light">
            Let's build training data that makes your AI models shine
          </p>
          
          <Button 
            size="lg" 
            className="bg-white hover:bg-white/90 text-primary font-semibold px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 mb-16"
          >
            Let's Start Your Project!
          </Button>
          
          <div className="flex flex-col items-center gap-6">
            <a 
              href="mailto:hello@sentrics.com" 
              className="flex items-center gap-2 text-white/90 hover:text-white transition-colors text-lg"
            >
              <Mail className="h-5 w-5" />
              hello@sentrics.com
            </a>
            
            <div className="flex gap-6">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5 text-white" />
              </a>
            </div>
            
            <p className="text-white/60 text-sm mt-6">
              © 2024 Sentrics. Data made with love.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
