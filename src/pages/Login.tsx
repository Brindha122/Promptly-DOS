import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import Logo from "../components/Logo";
import { Eye, EyeOff } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { toast.error("Email is required"); return; }
    if (!password) { toast.error("Password is required"); return; }

    setSubmitting(true);
    const ok = await login(email, password);
    setSubmitting(false);

    if (ok) {
      toast.success("Welcome back!");
      navigate("/");
      return;
    }

    toast.error("Invalid credentials");
  };

  return (
    <div className="app-auth-bg flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm animate-fade-in">
        <div className="mb-8 flex justify-center"><Logo size="large" /></div>
        <div className="glass-panel rounded-2xl p-8 shadow-card">
          <h1 className="mb-1 text-center font-display text-xl font-bold text-card-foreground">Welcome back</h1>
          <p className="mb-6 text-center text-sm text-muted-foreground">Sign in to your account</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-foreground">Password</label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="********" className="w-full rounded-lg border border-input bg-background/70 px-3 py-2.5 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-primary transition" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button disabled={submitting} type="submit" className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <p className="mt-5 text-center text-xs text-muted-foreground">Don't have an account?{" "}<Link to="/signup" className="font-medium text-primary hover:underline">Sign up</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
