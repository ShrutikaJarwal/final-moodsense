import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Brain } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiService } from "@/services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ✅ FIXED GOOGLE LOGIN — NO API CALL
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:3001/google/login";
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await apiService.login({ username: email, password });
      console.log("Login successful:", response);
      navigate("/chat");
    } catch (error) {
      console.error("Login error:", error);
      setError("Invalid credentials");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 bg-caramel rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-coffee-light rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-coffee-medium rounded-full animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <Card className="w-full max-w-md p-8 bg-card/50 backdrop-blur-sm border-border shadow-warm relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">
            Welcome to <span className="gradient-text">𝕾αɾʋαɳƚα AI</span>
          </h1>
          <p className="text-muted-foreground mt-2">login to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {error && <div className="text-sm text-destructive text-center">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "logging in..." : "login"}
          </Button>
        </form>

        {/* GOOGLE LOGIN BUTTON */}
        <Button
          type="button"
          className="w-full mt-4"
          onClick={handleGoogleLogin}
        >
          Continue With Google
        </Button>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <button
              className="text-primary hover:underline"
              onClick={() => navigate("/signup")}
            >
              signup
            </button>
          </p>

          <p className="text-sm text-muted-foreground mt-2">
            <button
              className="text-primary hover:underline"
              onClick={() => navigate("/")}
            >
              ← Back to Home
            </button>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Login;
