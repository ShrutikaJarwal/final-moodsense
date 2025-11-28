import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Brain } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiService } from "@/services/api";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ⭐ UPDATED Google Login Function — direct redirect to backend
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:3001/google/login";
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await apiService.register({ username, email, password });
      console.log("Signup successful:", response);
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);
      setError("Failed to create account");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4 relative overflow-hidden">

      {/* UI same as before */}

      <Card className="w-full max-w-md p-8 bg-card/50 backdrop-blur-sm border-border shadow-warm relative z-10">

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">
            Join to <span className="gradient-text">𝕾αɾʋαɳƚα AI</span>
          </h1>
          <p className="text-muted-foreground mt-2">Create your account</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          {error && <div className="text-sm text-destructive text-center">{error}</div>}

          <div className="space-y-2">
            <Label>Username</Label>
            <Input value={username} onChange={(e) => setUsername(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <Label>Password</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Sign Up"}
          </Button>
        </form>

        <div className="relative mt-4 mb-4">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        {/* ⭐ Google Login Button */}
        <Button type="button" className="w-full" onClick={handleGoogleLogin}>
          Continue with Google
        </Button>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <button className="text-primary hover:underline" onClick={() => navigate("/login")}>login</button>
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            <button className="text-primary hover:underline" onClick={() => navigate("/")}>← Back to Home</button>
          </p>
        </div>

      </Card>
    </div>
  );
};

export default Signup;
