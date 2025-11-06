import { Shield, Users, MessageCircle, Scale } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "99.9% Accuracy Guarantee",
    description: "Precision-labeled data validated by AI-assisted QC and expert human review - your models deserve nothing less.",
  },
  {
    icon: Users,
    title: "Personalized for Your AI",
    description: "We learn your specific model requirements and API needs, delivering custom-tailored training data every time.",
  },
  {
    icon: MessageCircle,
    title: "Always Here for You",
    description: "Responsive support and a collaborative approach ensure a smooth journey, every time.",
  },
  {
    icon: Scale,
    title: "Ethical & Transparent",
    description: "We believe in fair practices for data and people, building trust from the ground up.",
  },
];

const WhySection = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
          Why Our Clients Love Sentrics?
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          The personalized approach that AI companies trust
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 rounded-3xl gradient-card border-border/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="h-8 w-8 text-accent" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
