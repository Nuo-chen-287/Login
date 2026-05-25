"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { Input } from "@/components/ui/input";
import { AnimatedCharacters } from "@/components/ui/animated-characters";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo only - no actual auth
    alert(`Demo login with: ${email}`);
  };

  return (
    <div className="min-h-screen max-h-screen overflow-hidden grid lg:grid-cols-2">
      {/* Left Content Section with Animated Characters */}
      <div className="relative hidden lg:flex flex-col justify-center bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600 dark:from-white/90 dark:via-white/80 dark:to-white/70 p-8 text-white dark:text-gray-900">
        <div className="relative z-20 flex items-end justify-center h-[500px]">
          <AnimatedCharacters
            isTyping={isTyping}
            showPassword={showPassword}
            passwordLength={password.length}
          />
        </div>

        {/* Decorative elements */}
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
        <div className="absolute top-1/4 right-1/4 size-64 bg-gray-400/20 dark:bg-gray-300/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 size-96 bg-gray-300/20 dark:bg-gray-200/20 rounded-full blur-3xl" />
      </div>

      {/* Right Login Section */}
      <div className="flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-[460px]">

          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold tracking-tight mb-3">
              Welcome back!
            </h1>
            <p className="text-muted-foreground text-base">
              Please enter your details
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-base font-medium leading-none"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="off"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsTyping(true)}
                onBlur={() => setIsTyping(false)}
                className="h-14 text-base bg-background border-border/60 focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-base font-medium leading-none"
              >
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-14 text-base pr-12 bg-background border-border/60 focus:border-primary"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="size-6" />
                  ) : (
                    <Eye className="size-6" />
                  )}
                </button>
              </div>
            </div>

            <div className="text-right">
              <span className="text-base text-primary hover:underline font-medium cursor-pointer">
                Forgot password?
              </span>
            </div>

            <InteractiveHoverButton
              type="submit"
              text="Log in"
              className="w-full h-14 text-lg font-medium"
            />

            {/* Sign Up Link */}
            <div className="text-center text-base text-muted-foreground mt-4">
              Don&apos;t have an account?{" "}
              <span className="text-foreground font-medium hover:underline cursor-pointer">
                Sign Up
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
