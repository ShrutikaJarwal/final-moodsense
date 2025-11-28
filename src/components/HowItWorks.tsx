import { Card } from "@/components/ui/card";
import { MessageCircle, Mic, BarChart, Bell } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Text Input",
    description: "Share your thoughts and feelings through natural conversation with your AI buddy via text messages."
  },
  {
    icon: Mic,
    step: "02", 
    title: "Voice Input",
    description: "Speak naturally to your AI companion. Advanced voice analysis detects emotional patterns in your tone and speech."
  },
  {
    icon: BarChart,
    step: "03",
    title: "Real-time Analysis",
    description: "Sophisticated algorithms process your inputs instantly, generating detailed mood insights and tracking emotional trends."
  },
  {
    icon: Bell,
    step: "04",
    title: "Personalized Support",
    description: "Receive tailored recommendations, mood insights, and gentle guidance to improve your emotional well-being."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our intelligent system transforms complex emotional data into actionable insights
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <Card 
                key={index}
                className="p-6 bg-card/50 backdrop-blur-sm border-border hover:shadow-warm transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center relative">
                      <step.icon className="w-8 h-8 text-primary-foreground" />
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-caramel text-foreground text-xs font-bold rounded-full flex items-center justify-center">
                        {step.step}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Decorative elements */}
          <div className="relative">
            <div className="absolute -top-8 -left-8 w-24 h-24 bg-caramel/20 rounded-full animate-pulse-slow"></div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-coffee-light/30 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;