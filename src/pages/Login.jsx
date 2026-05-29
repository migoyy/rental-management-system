// ─── Login.jsx ────────────────────────────────────────────────────────────────

import { useState }     from "react";
import { useNavigate }  from "react-router-dom";
import { Building2, Mail, Key, ChevronRight, AlertCircle } from "lucide-react";
import { useAuth }      from "../context/AuthContext";

export default function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const [email,    setEmail]    = useState("admin@workspacehub.com");
  const [password, setPassword] = useState("password");
  const [remember, setRemember] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login({ email, password });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient blobs */}
      {[
        { x: "8%",  y: "12%", s: 320, c: "#3b82f6" },
        { x: "68%", y: "55%", s: 420, c: "#6366f1" },
        { x: "38%", y: "78%", s: 260, c: "#06b6d4" },
      ].map((b, i) => (
        <div key={i} className="absolute rounded-full pointer-events-none opacity-[0.07]"
          style={{ left: b.x, top: b.y, width: b.s, height: b.s, background: b.c, filter: "blur(65px)" }}
        />
      ))}

      <div className="w-full max-w-[420px] relative">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">

          {/* Card header */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-8 py-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur">
                <Building2 size={22} className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-xl leading-none">WorkspaceHub</p>
                <p className="text-blue-200 text-sm">Management System</p>
              </div>
            </div>
            <p className="text-white/75 text-sm">Sign in to manage your workspace</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 py-7 space-y-5">
            {error && (
              <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3 rounded-xl">
                <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">Password</label>
              <div className="relative">
                <Key size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
                <span className="text-sm text-slate-600">Remember me</span>
              </label>
              <span className="text-sm text-blue-600 font-medium cursor-pointer hover:underline">
                Forgot password?
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 text-sm"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                <>Sign In <ChevronRight size={15} /></>
              )}
            </button>

            {/* Demo hint */}
            <p className="text-center text-xs text-slate-400 border-t border-slate-100 pt-4">
              Demo: <span className="font-medium text-slate-600">admin@workspacehub.com</span>
              {" "}/ <span className="font-medium text-slate-600">password</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
