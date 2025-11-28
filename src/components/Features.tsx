import { Card } from "@/components/ui/card";
import { Brain, Shield, Zap, Target, BarChart3, Clock } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Advanced AI Detection",
    description: "State-of-the-art machine learning algorithms analyze micro-expressions and behavioral patterns for precise mood recognition."
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your emotional data is encrypted and processed locally. We never store or share your personal mood information."
  },
  {
    icon: Zap,
    title: "Real-Time Analysis",
    description: "Instant mood detection with sub-second response times. Get immediate insights into emotional states as they happen."
  },
  {
    icon: Target,
    title: "Precision Accuracy",
    description: "NA accuracy rate across diverse demographics and lighting conditions. Consistently reliable results you can trust."
  },
  {
    icon: BarChart3,
    title: "Detailed Analytics",
    description: "Comprehensive mood tracking with historical data, trends, and personalized insights for better emotional understanding."
  },
  {
    icon: Clock,
    title: "24/7 Monitoring",
    description: "Continuous mood monitoring with smart notifications and alerts. Never miss important emotional patterns or changes."
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Powerful <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover how 𝕾αɾʋαɳƚα transforms emotional intelligence with cutting-edge technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-8 group hover:shadow-warm transition-all duration-300 hover:-translate-y-2 bg-card border-border"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 bg-gradient-warm rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground group-hover:text-coffee-dark transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;