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