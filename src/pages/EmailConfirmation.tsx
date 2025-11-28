import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Brain } from "lucide-react";
import { apiService } from "@/services/api";

const EmailConfirmation = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState(
    "A confirmation email has been sent to your address. Please check your inbox and click the confirmation link."
  );
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState("");

  const handleResend = async () => {
    setIsResending(true);
    setError("");
    try {
      await apiService.resendConfirmationEmail();
      setMessage(
        "Confirmation email resent. Please check your inbox."
      );
    } catch (err) {
      setError("Failed to resend confirmation email. Please try again later.");
    }
    setIsResending(false);
  };

  const handleGoToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 bg-caramel rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-coffee-light rounded-full animate-pulse-slow"></div>
        <div
          className="absolute top-1/2 left-10 w-16 h-16 bg-coffee-medium rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <Card className="w-full max-w-md p-8 bg-card/50 backdrop-blur-sm border-border shadow-warm relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold gradient-text mb-4">
            Email Confirmation Required
          </h1>
          <p className="text-muted-foreground mb-6">{message}</p>
          {error && <p className="text-destructive mb-6">{error}</p>}

          <button
            disabled={isResending}
            onClick={handleResend}
            className="btn btn-primary mb-4"
          >
            {isResending ? "Resending..." : "Resend Confirmation Email"}
          </button>

          <div>
            <button
              onClick={handleGoToLogin}
              className="text-primary hover:underline"
            >
              Back to Login
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EmailConfirmation;
