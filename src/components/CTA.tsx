import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CTA = () => {
  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-40 h-40 bg-primary-foreground rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-primary-foreground rounded-full animate-float"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-primary-foreground rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-6xl font-bold text-primary-foreground leading-tight">
              Ready to Transform Your
              <span className="block">Emotional Intelligence?</span>
            </h2>
            
            <p className="text-xl text-primary-foreground/80 leading-relaxed max-w-2xl mx-auto">
              Join thousands of users who have discovered the power of AI-driven mood detection. 
              Start your journey to better emotional awareness today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="secondary"
              size="lg"
              className="group bg-primary-foreground text-coffee-dark hover:bg-primary-foreground/90 shadow-xl"
              onClick={() => navigate("/signup")}
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              variant="glass"
              size="lg"
              className="text-primary-foreground border-primary-foreground/30"
              onClick={() => navigate("/chat")}
            >
              <Sparkles className="w-5 h-5" />
              Schedule Demo
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="pt-12 space-y-4">
            <p className="text-primary-foreground/60 text-sm uppercase tracking-wide">
              Trusted by leading organizations
            </p>
            <div className="flex justify-center items-center gap-8 opacity-60">
              <div className="w-24 h-8 bg-primary-foreground/20 rounded animate-pulse-slow"></div>
              <div className="w-28 h-8 bg-primary-foreground/20 rounded animate-pulse-slow" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-20 h-8 bg-primary-foreground/20 rounded animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
              <div className="w-32 h-8 bg-primary-foreground/20 rounded animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;