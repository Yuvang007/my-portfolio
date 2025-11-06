import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 gradient-hero opacity-95" />
        <img 
          src={heroBg} 
          alt="Neural network visualization" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
      </div>
      
      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-azure/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      
      {/* Content */}
      <div className="container relative z-10 px-6 py-20 text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
            Sentrics
          </h1>
          <p className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white/95 mb-4 max-w-4xl mx-auto leading-tight">
            Stop Cleaning Data.<br />Start Building Better AI.
          </p>
          <p className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Personalized, precision-labeled training data that powers superior AI models and APIs. 99.9% accuracy, guaranteed.
          </p>
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-primary font-semibold px-8 py-6 text-lg rounded-2xl glow-teal hover:glow-teal-subtle transition-all duration-300 hover:scale-105"
          >
            Schedule a Friendly Chat
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
