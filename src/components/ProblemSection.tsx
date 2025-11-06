import { Clock, AlertCircle, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const problems = [
  {
    icon: Clock,
    title: "Time Wasted",
    description: "Your AI engineers are stuck labeling data instead of building breakthrough models and APIs.",
  },
  {
    icon: AlertCircle,
    title: "Generic Data Quality",
    description: "Off-the-shelf labeling doesn't understand your unique AI use case, leading to poor model performance.",
  },
  {
    icon: TrendingUp,
    title: "Scaling Bottlenecks",
    description: "Your API demands are growing, but inconsistent training data is holding your AI models back.",
  },
];

const ProblemSection = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-primary">
          Data Headaches? We've Got the Cure.
        </h2>
        <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          We understand what holds AI companies back from shipping better models
        </p>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {problems.map((problem, index) => (
            <Card 
              key={index}
              className="p-8 rounded-3xl gradient-card border-border/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                  <problem.icon className="h-10 w-10 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-primary">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
