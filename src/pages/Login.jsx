import { useForm } from "react-hook-form";
import { useAuthContext } from "../context/useAuthContext";
import { apiFetch } from "../api/apiClient";
import TextField from "../components/forms/TextField";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { usePageTitle } from "./usePageTitle";

export default function Login() {
  usePageTitle("Login");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { login, logoutNotice } = useAuthContext();
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: (payload) =>
      apiFetch("/login", { method: "POST", body: payload }),
    onSuccess: (data) => {
      login(data);
      navigate("/admin/interpreters", { replace: true });
    },
  });

  const onSubmit = (data) => loginMutation.mutate(data);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl p-8">
        <h1 className="text-2xl font-bold text-slate-900">Login</h1>
        <p className="mt-1 text-sm text-slate-600">
          Log in to view interpreter profiles. Admins can also manage them.
        </p>

        {logoutNotice && !loginMutation.isError && (
          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
            {logoutNotice}
          </div>
        )}

        {loginMutation.isError && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {loginMutation.error.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email", {
              required: "Email required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            })}
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password", { required: "Password required" })}
          />

          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {loginMutation.isPending ? "Signing in..." : "Login"}
          </button>

          <p className="text-center text-sm text-slate-600">
            New here?{" "}
            <Link
              className="font-semibold text-blue-600 hover:underline"
              to="/register"
            >
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
