"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lock } from "lucide-react";

export default function PasswordGate({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  // Strictly uses NEXT_PUBLIC_APP_PASSWORD from environment variables.
  // The hardcoded fallback "admin123" has been removed.
  const correctPassword = process.env.NEXT_PUBLIC_APP_PASSWORD;

  useEffect(() => {
    const authStatus = localStorage.getItem("is_app_authenticated");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if the password matches the environment variable.
    // Only authenticate if correctPassword is defined and matches user input.
    if (correctPassword && password === correctPassword) {
      setIsAuthenticated(true);
      localStorage.setItem("is_app_authenticated", "true");
      setError(false);
    } else {
      setError(true);
      setPassword("");
    }
  };

  if (loading) return null;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-none">
          <CardHeader className="text-center space-y-2 pb-8">
            <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-2">
              <Lock className="w-8 h-8 text-secondary" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">Protected Access</CardTitle>
            <CardDescription className="text-muted-foreground">
              Please enter the authorization password to access the Birth Certificate Portal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Input
                  type="password"
                  placeholder="Enter access password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`h-12 text-center text-lg ${error ? "border-destructive focus-visible:ring-destructive" : ""}`}
                  autoFocus
                />
                {error && (
                  <p className="text-sm text-destructive text-center font-medium animate-in fade-in slide-in-from-top-1">
                    Invalid password. Access denied.
                  </p>
                )}
                {!correctPassword && (
                  <p className="text-xs text-amber-600 text-center font-medium mt-2">
                    System Alert: Environment variable is not configured.
                  </p>
                )}
              </div>
              <Button 
                type="submit" 
                className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-12 rounded-lg transition-all"
              >
                Authenticate
              </Button>
            </form>
            <p className="mt-8 text-center text-xs text-muted-foreground">
              Unauthorized access is strictly prohibited.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
