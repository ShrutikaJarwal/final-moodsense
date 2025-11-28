# MoodSense AI - Complete Project Code Documentation

## Project Overview
𝕾αɾʋαɳƚα is a React-based web application that provides AI-powered mood detection and analysis through text and voice inputs. The application features a modern, responsive design with a warm brown color palette and includes components for navigation, hero section, features showcase, mood analytics, workflow demonstration, and call-to-action.

## Technology Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: TanStack Query

---

## 1. Entry Point & App Configuration

### src/main.tsx
```tsx
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById("root")!).render(<App />);
```

### src/App.tsx
```tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
```

---

## 2. Main Page Layout

### src/pages/Index.tsx
```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import MoodChart from "@/components/MoodChart";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Features />
      <MoodChart />
      <HowItWorks />
      <CTA />
    </div>
  );
};

export default Index;
```

---

## 3. Component Library

### src/components/Navigation.tsx
```tsx
import { Button } from "@/components/ui/button";
import { Brain, Menu } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">
              Mood<span className="gradient-text">Sense</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#dashboard" className="text-foreground hover:text-coffee-medium transition-colors">
              Dashboard
            </a>
            <a href="#analytics" className="text-foreground hover:text-coffee-medium transition-colors">
              Analytics
            </a>
            <a href="#settings" className="text-foreground hover:text-coffee-medium transition-colors">
              Settings
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button variant="hero" size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
```

### src/components/Hero.tsx
```tsx
import { Button } from "@/components/ui/button";
import { Brain, Sparkles, Heart, TrendingUp } from "lucide-react";
import heroBrain from "@/assets/hero-brain.jpg";
import Link from "next/link";


const Hero = () => {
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
                <span className="text-foreground">Mood</span>
                <span className="gradient-text">Sense</span>
                <span className="block text-coffee-medium">AI</span>
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Measure & improve your mood in real-time with your personal AI chatbot. Available 24/7 with insights just for you.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button asChild variant="hero" size="lg" className="group" >
               <a href="/src/pages/chat.tsx" target="_blank" rel="noopener noreferrer">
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
                className="w-full h-auto object-cover animate-float"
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
```

### src/components/Features.tsx
```tsx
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
```

### src/components/MoodChart.tsx
```tsx
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { BarChart, MessageCircle, Bell } from "lucide-react";

const moodData = [
  { time: "Mon", mood: 65, energy: 70 },
  { time: "Tue", mood: 72, energy: 68 },
  { time: "Wed", mood: 58, energy: 62 },
  { time: "Thu", mood: 78, energy: 82 },
  { time: "Fri", mood: 85, energy: 88 },
  { time: "Sat", mood: 82, energy: 85 },
  { time: "Sun", mood: 75, energy: 78 },
];

const chartConfig = {
  mood: {
    label: "Mood Score",
    color: "hsl(var(--coffee-medium))",
  },
  energy: {
    label: "Energy Level",
    color: "hsl(var(--caramel))",
  },
};

const MoodChart = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Your Mood <span className="gradient-text">Analytics</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Track your emotional journey with beautiful, insightful visualizations
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Chart */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border shadow-warm">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-2">Weekly Mood Trends</h3>
                <p className="text-muted-foreground">Your emotional patterns over the past week</p>
              </div>
              
              <ChartContainer config={chartConfig} className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={moodData}>
                    <defs>
                      <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--coffee-medium))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--coffee-medium))" stopOpacity={0.1}/>
                      </linearGradient>
                      <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--caramel))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--caramel))" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="time" 
                      axisLine={false}
                      tickLine={false}
                      className="text-muted-foreground"
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      className="text-muted-foreground"
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area
                      type="monotone"
                      dataKey="mood"
                      stroke="hsl(var(--coffee-medium))"
                      strokeWidth={3}
                      fill="url(#moodGradient)"
                    />
                    <Area
                      type="monotone"
                      dataKey="energy"
                      stroke="hsl(var(--caramel))"
                      strokeWidth={3}
                      fill="url(#energyGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-subtle rounded-xl">
                  <div className="text-2xl font-bold text-coffee-dark">73</div>
                  <div className="text-sm text-muted-foreground">Avg Mood</div>
                </div>
                <div className="text-center p-4 bg-gradient-subtle rounded-xl">
                  <div className="text-2xl font-bold text-caramel">+8%</div>
                  <div className="text-sm text-muted-foreground">This Week</div>
                </div>
              </div>
            </div>
          </Card>

          {/* Features */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="glass p-6 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center">
                    <BarChart className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">Intelligent Insights</h4>
                    <p className="text-sm text-muted-foreground">AI-powered mood analysis</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Advanced algorithms identify patterns in your emotional data, providing actionable insights for better mental health.
                </p>
              </div>

              <div className="glass p-6 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-caramel rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">Conversational AI</h4>
                    <p className="text-sm text-muted-foreground">Your personal mood companion</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Chat naturally with your AI buddy through text and voice, building a deeper understanding of your emotional patterns.
                </p>
              </div>

              <div className="glass p-6 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-coffee-light rounded-xl flex items-center justify-center">
                    <Bell className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">Proactive Support</h4>
                    <p className="text-sm text-muted-foreground">24/7 emotional wellness</p>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  Receive timely reminders, mood check-ins, and personalized recommendations to maintain optimal emotional well-being.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoodChart;
```

### src/components/HowItWorks.tsx
```tsx
import { Card } from "@/components/ui/card";
import { MessageCircle, Mic, BarChart, Bell } from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.jpg";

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

          {/* Dashboard Preview */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-warm animate-float">
              <img 
                src={dashboardPreview} 
                alt="MoodSense AI dashboard interface"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-hero opacity-10"></div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 w-24 h-24 bg-caramel/20 rounded-full animate-pulse-slow"></div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-coffee-light/30 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
```

### src/components/CTA.tsx
```tsx
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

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
            >
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="glass" 
              size="lg"
              className="text-primary-foreground border-primary-foreground/30"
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
```

---

## 4. Styling & Design System

### src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definition of the design system. All colors, gradients, fonts, etc should be defined here. 
All colors MUST be HSL.
*/

@layer base {
  :root {
    /* Warm Brown Color Palette */
    --background: 35 15% 97%;
    --foreground: 25 40% 15%;

    --card: 35 20% 95%;
    --card-foreground: 25 35% 20%;

    --popover: 35 25% 96%;
    --popover-foreground: 25 40% 15%;

    --primary: 25 65% 35%;
    --primary-foreground: 35 15% 97%;
    --primary-hover: 25 70% 30%;

    --secondary: 30 25% 85%;
    --secondary-foreground: 25 40% 25%;

    --muted: 35 20% 90%;
    --muted-foreground: 25 25% 50%;

    --accent: 30 45% 75%;
    --accent-foreground: 25 40% 20%;

    --destructive: 0 75% 55%;
    --destructive-foreground: 35 15% 97%;

    --border: 30 20% 85%;
    --input: 30 25% 88%;
    --ring: 25 65% 35%;

    /* Design System Tokens */
    --coffee-dark: 25 65% 25%;
    --coffee-medium: 25 55% 35%;
    --coffee-light: 30 35% 65%;
    --cream: 35 25% 90%;
    --warm-white: 35 15% 97%;
    --caramel: 30 45% 55%;

    /* Gradients */
    --gradient-hero: linear-gradient(135deg, hsl(var(--coffee-dark)), hsl(var(--coffee-medium)));
    --gradient-warm: linear-gradient(135deg, hsl(var(--caramel)), hsl(var(--coffee-light)));
    --gradient-subtle: linear-gradient(180deg, hsl(var(--warm-white)), hsl(var(--cream)));

    /* Shadows */
    --shadow-warm: 0 10px 40px -10px hsl(var(--coffee-medium) / 0.3);
    --shadow-glow: 0 0 30px hsl(var(--caramel) / 0.4);

    --radius: 0.75rem;

    --sidebar-background: 0 0% 98%;
    --sidebar-foreground: 240 5.3% 26.1%;
    --sidebar-primary: 240 5.9% 10%;
    --sidebar-primary-foreground: 0 0% 98%;
    --sidebar-accent: 240 4.8% 95.9%;
    --sidebar-accent-foreground: 240 5.9% 10%;
    --sidebar-border: 220 13% 91%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }

  .dark {
    /* Dark Brown Theme */
    --background: 25 25% 8%;
    --foreground: 35 15% 92%;

    --card: 25 30% 12%;
    --card-foreground: 35 15% 90%;

    --popover: 25 35% 10%;
    --popover-foreground: 35 15% 92%;

    --primary: 30 45% 65%;
    --primary-foreground: 25 25% 8%;
    --primary-hover: 30 50% 60%;

    --secondary: 25 20% 20%;
    --secondary-foreground: 35 15% 85%;

    --muted: 25 25% 15%;
    --muted-foreground: 30 15% 60%;

    --accent: 30 35% 25%;
    --accent-foreground: 35 15% 90%;

    --destructive: 0 75% 55%;
    --destructive-foreground: 35 15% 92%;

    --border: 25 20% 18%;
    --input: 25 25% 20%;
    --ring: 30 45% 65%;

    /* Dark Mode Design Tokens */
    --coffee-dark: 25 35% 15%;
    --coffee-medium: 25 25% 25%;
    --coffee-light: 30 20% 35%;
    --cream: 25 15% 25%;
    --warm-white: 25 25% 8%;
    --caramel: 30 35% 45%;

    --gradient-hero: linear-gradient(135deg, hsl(var(--coffee-dark)), hsl(var(--coffee-medium)));
    --gradient-warm: linear-gradient(135deg, hsl(var(--caramel)), hsl(var(--coffee-light)));
    --gradient-subtle: linear-gradient(180deg, hsl(var(--warm-white)), hsl(var(--cream)));

    --shadow-warm: 0 10px 40px -10px hsl(var(--coffee-medium) / 0.5);
    --shadow-glow: 0 0 30px hsl(var(--caramel) / 0.3);
    --sidebar-background: 240 5.9% 10%;
    --sidebar-foreground: 240 4.8% 95.9%;
    --sidebar-primary: 224.3 76.3% 48%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 240 3.7% 15.9%;
    --sidebar-accent-foreground: 240 4.8% 95.9%;
    --sidebar-border: 240 3.7% 15.9%;
    --sidebar-ring: 217.2 91.2% 59.8%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-feature-settings: "rlig" 1, "calt" 1;
  }

  html {
    scroll-behavior: smooth;
  }

  /* Custom animation utilities */
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  .animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
  }

  .animate-pulse-slow {
    animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Gradient text utilities */
  .gradient-text {
    background: var(--gradient-warm);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Glass morphism effect */
  .glass {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
}
```

### tailwind.config.ts
```typescript
import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					hover: 'hsl(var(--primary-hover))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				'coffee-dark': 'hsl(var(--coffee-dark))',
				'coffee-medium': 'hsl(var(--coffee-medium))',
				'coffee-light': 'hsl(var(--coffee-light))',
				'cream': 'hsl(var(--cream))',
				'warm-white': 'hsl(var(--warm-white))',
				'caramel': 'hsl(var(--caramel))',
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				}
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'float': 'float 6s ease-in-out infinite',
				'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
				'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
				'gradient': 'gradient 8s ease infinite'
			},
			backgroundImage: {
				'gradient-warm': 'var(--gradient-warm)',
				'gradient-hero': 'var(--gradient-hero)',
				'gradient-subtle': 'var(--gradient-subtle)'
			},
			boxShadow: {
				'warm': 'var(--shadow-warm)',
				'glow': 'var(--shadow-glow)'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

---

## 5. Key Features & Design Elements

### Design System Highlights
- **Color Palette**: Warm brown tones with caramel accents
- **Typography**: Clean, modern font with gradient text effects
- **Animations**: Floating elements, fade-in effects, and smooth transitions
- **Glass Morphism**: Subtle backdrop blur effects for modern UI
- **Responsive Design**: Mobile-first approach with responsive grids

### Core Functionality
1. **Navigation**: Fixed header with smooth scrolling navigation
2. **Hero Section**: Compelling landing area with statistics and CTAs
3. **Features**: Six-card grid showcasing key capabilities
4. **Mood Analytics**: Interactive charts displaying mood data trends
5. **How It Works**: Four-step process explanation with visual preview
6. **Call to Action**: Final conversion section with trust indicators

### Technical Architecture
- **Component Structure**: Modular, reusable React components
- **State Management**: TanStack Query for server state
- **Styling**: Utility-first CSS with Tailwind and custom design tokens
- **Data Visualization**: Recharts for mood analytics
- **Icons**: Lucide React for consistent iconography
- **Responsive**: Mobile-first design with breakpoint utilities

---

*This documentation covers the complete codebase for the MoodSense AI landing page application. All components follow modern React best practices with TypeScript, responsive design, and accessibility considerations.*