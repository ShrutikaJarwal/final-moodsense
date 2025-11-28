import { Button } from "@/components/ui/button";
import { Brain, Sparkles, Heart, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBrain from "@/assets/woody.png";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-subtle">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 bg-caramel rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-coffee-light rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-coffee-medium rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-coffee-medium">
                <Brain className="w-6 h-6" />
                <span className="text-sm font-medium tracking-wide uppercase">AI-Powered Insights</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-foreground">𝕾</span>
                <span className="gradient-text">αɾʋαɳƚα</span>
                <span className="block text-coffee-medium">AI</span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Measure & improve your mood in real-time with your personal AI chatbot. Available 24/7 with insights just for you.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="lg" className="group" onClick={() => navigate('/chat')}>
                Chat with woody
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-coffee-dark">NA</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-coffee-dark">NA</div>
                <div className="text-sm text-muted-foreground">Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-coffee-dark">24/7</div>
                <div className="text-sm text-muted-foreground">Monitoring</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-warm">
              <img 
                src={heroBrain} 
                alt="AI mood detection visualization" 
                className="w-40 h-45 object-contain mx-auto animate-float"
              />
              <div className="absolute inset-0 bg-gradient-hero opacity-20"></div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 glass p-4 rounded-2xl animate-pulse-slow">
              <Heart className="w-8 h-8 text-coffee-medium" />
            </div>
            <div className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl animate-float" style={{ animationDelay: '1s' }}>
              <TrendingUp className="w-8 h-8 text-caramel" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;