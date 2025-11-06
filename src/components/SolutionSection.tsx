import { Upload, Sparkles, Rocket } from "lucide-react";

const steps = [
  {
    number: "1",
    icon: Upload,
    title: "Simple Send-off",
    description: "Securely upload your data with a few clicks, we make it easy!",
  },
  {
    number: "2",
    icon: Sparkles,
    title: "Personalized Labeling",
    description: "Our domain experts learn your specific AI use case and deliver precision annotations tailored to your models.",
  },
  {
    number: "3",
    icon: Rocket,
    title: "Ship Better AI",
    description: "Deploy production-ready training data that makes your AI models and APIs perform at their best!",
  },
];

const SolutionSection = () => {
  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
          Your Data, Handled with Care.
        </h2>
        <p className="text-2xl text-center mb-20 text-accent font-medium">
          Our 3-Step Process
        </p>
        
        <div className="max-w-5xl mx-auto relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-accent/30 via-accent/50 to-accent/30 -translate-y-1/2" />
          
          <div className="grid md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="flex flex-col items-center text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative mb-8">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-azure flex items-center justify-center glow-teal-subtle">
                    <step.icon className="h-14 w-14 text-white" strokeWidth={1.5} />
                  </div>
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xl shadow-lg">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-primary">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
