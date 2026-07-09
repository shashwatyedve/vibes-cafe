import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "", rememberMe: false });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (formError) setFormError("");
  };

  const validate = () => {
    const next = {};
    if (!form.email.trim()) {
      next.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!form.password) {
      next.password = "Password is required.";
    } else if (form.password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      // Simulated auth call — swap with real API / Firebase later.
      await new Promise((resolve) => setTimeout(resolve, 700));
      navigate("/home");
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#FBF3E3] px-4 py-10 sm:py-14">
      {/* Ambient background texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #3D2A1F 1.5px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#C8722A]/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-[#C8722A]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md animate-[fadeInUp_0.5s_cubic-bezier(0.16,1,0.3,1)] rounded-3xl bg-[#FFFDF8]/95 p-8 shadow-[0_20px_60px_rgba(61,42,31,0.15)] ring-1 ring-[#3D2A1F]/5 backdrop-blur-sm sm:p-10">
        <div className="mb-8 text-center">
          <Link
            to="/"
            className="mb-4 inline-block font-serif text-2xl font-bold tracking-tight text-[#3D2A1F]"
          >
            The Vibes Café
          </Link>
          <h1 className="font-serif text-3xl font-bold text-[#3D2A1F]">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-[#6B5645]">
            Log in to order your favourites and manage reservations.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          {formError && (
            <div
              role="alert"
              className="animate-[fadeIn_0.3s_ease-out] rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-600"
            >
              {formError}
            </div>
          )}

          {/* Email */}
          <div className="w-full">
            <label
              htmlFor="login-email"
              className="mb-1.5 block text-sm font-medium text-[#3D2A1F]"
            >
              Email address<span className="ml-0.5 text-[#C8722A]">*</span>
            </label>
            <div className="relative">
              <svg
                className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#8A7566]"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 6-10 7L2 6" />
              </svg>
              <input
                id="login-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "login-email-error" : undefined}
                className={[
                  "w-full rounded-xl border bg-[#FBF3E3]/60 px-4 py-2.5 pl-10 text-[15px] text-[#2E1E15]",
                  "placeholder:text-[#8A7566]/70",
                  "transition-all duration-200 ease-out",
                  "focus:outline-none focus:ring-2 focus:ring-[#C8722A]/40 focus:border-[#C8722A]",
                  errors.email
                    ? "border-red-300 focus:ring-red-400/30 focus:border-red-400"
                    : "border-[#3D2A1F]/10 hover:border-[#3D2A1F]/20",
                ].join(" ")}
              />
            </div>
            {errors.email && (
              <p
                id="login-email-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-500"
              >
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="w-full">
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-sm font-medium text-[#3D2A1F]"
            >
              Password<span className="ml-0.5 text-[#C8722A]">*</span>
            </label>
            <div className="relative">
              <svg
                className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#8A7566]"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "login-password-error" : undefined}
                className={[
                  "w-full rounded-xl border bg-[#FBF3E3]/60 px-4 py-2.5 pl-10 pr-11 text-[15px] text-[#2E1E15]",
                  "placeholder:text-[#8A7566]/70",
                  "transition-all duration-200 ease-out",
                  "focus:outline-none focus:ring-2 focus:ring-[#C8722A]/40 focus:border-[#C8722A]",
                  errors.password
                    ? "border-red-300 focus:ring-red-400/30 focus:border-red-400"
                    : "border-[#3D2A1F]/10 hover:border-[#3D2A1F]/20",
                ].join(" ")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#8A7566] transition-colors hover:text-[#C8722A] focus:outline-none focus:ring-2 focus:ring-[#C8722A]/40"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                    <line x1="2" y1="2" x2="22" y2="22" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && (
              <p
                id="login-password-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-500"
              >
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-[#54402F]">
              <input
                type="checkbox"
                name="rememberMe"
                checked={form.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 rounded border-[#3D2A1F]/20 text-[#C8722A] focus:ring-[#C8722A]/40"
              />
              Remember me
            </label>

            <Link
              to="/forgot-password"
              className="font-medium text-[#C8722A] transition-colors hover:text-[#B35F1D]"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C8722A] px-6 py-3 text-[15px] font-semibold tracking-wide text-[#FFFDF8] shadow-[0_8px_20px_rgba(200,114,42,0.35)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#B35F1D] hover:shadow-[0_10px_26px_rgba(200,114,42,0.45)] focus:outline-none focus:ring-2 focus:ring-[#C8722A] focus:ring-offset-2 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading && (
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-[#FFFDF8]/50 border-t-[#FFFDF8]"
                aria-hidden="true"
              />
            )}
            Log In
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-[#6B5645]">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-[#C8722A] transition-colors hover:text-[#B35F1D]"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}