import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { adminLogin, isAdminLoggedIn } from "@/lib/admin-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/admin/login")({
  beforeLoad: () => {
    if (isAdminLoggedIn()) {
      throw redirect({ to: "/admin/" });
    }
  },
  component: AdminLogin,
});

function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (adminLogin(password)) {
        router.navigate({ to: "/admin/" });
      } else {
        setError("Incorrect password. Please try again.");
        setLoading(false);
      }
    }, 400);
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4"
      style={{ background: "var(--color-forest)" }}
    >
      {/* Ghost background text */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
      >
        <span
          className="font-display font-light text-parchment/[0.025] leading-none"
          style={{ fontSize: "clamp(10rem, 35vw, 28rem)" }}
        >
          TEA
        </span>
      </div>

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="mb-10 text-center">
          <p className="font-display text-4xl font-light text-parchment">
            Tea <em className="font-medium text-tea-gold">Junction</em>
          </p>
          <div className="mx-auto mt-3 h-px w-10 bg-tea-gold/50" />
        </div>

        <div
          className="rounded-2xl p-8"
          style={{
            background: "oklch(0.19 0.05 148)",
            border: "1px solid oklch(0.22 0.055 148)",
          }}
        >
          <h1 className="font-display text-2xl font-light text-parchment">Admin Sign In</h1>
          <p className="mt-1 font-body text-sm text-sage/60">Enter your password to continue</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div className="space-y-1.5">
              <Label className="font-body text-xs uppercase tracking-widest text-sage/70">Password</Label>
              <div className="relative">
                <Input
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="pr-10 bg-forest/50 border-parchment/10 text-parchment placeholder:text-sage/30 focus:border-tea-gold"
                  required
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sage/40 hover:text-sage"
                >
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-900/20 px-3 py-2 font-body text-xs text-red-400">{error}</p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-tea-gold text-forest font-body font-semibold hover:bg-tea-gold/90"
            >
              {loading ? "Signing in…" : "Sign In"}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center font-body text-xs text-sage/40">
          <a href="/" className="hover:text-tea-gold transition-colors">
            ← Back to website
          </a>
        </p>
      </div>
    </div>
  );
}
