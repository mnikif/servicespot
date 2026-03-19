"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Zap, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { signIn, signUp } from "@/lib/auth";
import { useAuth } from "@/lib/context/AuthContext";

export default function AuthPage() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user =
        mode === "signup"
          ? await signUp(email, password)
          : await signIn(email, password);
      setUser(user);
      router.push(mode === "signup" ? "/onboarding" : "/dashboard");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-6 py-12">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 rounded-xl bg-amber-400 flex items-center justify-center">
          <Zap size={16} className="text-slate-950" />
        </div>
        <span className="font-black text-white text-xl">ServiceSpot</span>
      </Link>

      <div className="w-full max-w-sm">
        {/* Toggle */}
        <div className="flex bg-slate-800 rounded-xl p-1 mb-8">
          <button
            onClick={() => setMode("signup")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              mode === "signup"
                ? "bg-amber-400 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Sign Up
          </button>
          <button
            onClick={() => setMode("signin")}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              mode === "signin"
                ? "bg-amber-400 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Log In
          </button>
        </div>

        <div className="text-center mb-6">
          <h1 className="text-2xl font-black text-white mb-1">
            {mode === "signup" ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-slate-400 text-sm">
            {mode === "signup"
              ? "Start finding clients in minutes."
              : "Pick up where you left off."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-slate-300">
                Password
              </label>
              {mode === "signin" && (
                <button
                  type="button"
                  className="text-xs text-amber-400 hover:text-amber-300"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                minLength={8}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-12 py-3 text-white placeholder:text-slate-600 focus:border-amber-400 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">
              {error}
            </div>
          )}

          <Button type="submit" fullWidth size="lg" disabled={loading}>
            {loading
              ? "Please wait…"
              : mode === "signup"
                ? "Create Account"
                : "Log In"}
          </Button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          By continuing, you agree to our{" "}
          <span className="text-slate-400">Terms of Service</span> and{" "}
          <span className="text-slate-400">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
