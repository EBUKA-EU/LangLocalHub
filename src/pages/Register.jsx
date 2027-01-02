import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { apiFetch } from "../api/apiClient";
import TextField from "../components/forms/TextField";
import { useNavigate, Link } from "react-router-dom";
import { usePageTitle } from "./usePageTitle";

export default function Register() {
  usePageTitle("Register");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const registerMutation = useMutation({
    mutationFn: (payload) =>
      apiFetch("/register", { method: "POST", body: payload }),
    onSuccess: () => {
      navigate("/login", { replace: true });
    },
  });

  // The backend rejects unknown fields, so the password confirmation is left out
  const onSubmit = ({ firstName, lastName, email, password }) =>
    registerMutation.mutate({ firstName, lastName, email, password });

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl p-8">
        <h1 className="text-2xl font-bold text-slate-900">Create Account</h1>
        <p className="mt-1 text-sm text-slate-600">
          Register to view interpreter profiles.
        </p>

        {registerMutation.isError && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {registerMutation.error.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField
              label="First Name"
              autoComplete="given-name"
              placeholder="John"
              error={errors.firstName?.message}
              {...register("firstName", { required: "First name required" })}
            />
            <TextField
              label="Last Name"
              autoComplete="family-name"
              placeholder="Doe"
              error={errors.lastName?.message}
              {...register("lastName", { required: "Last name required" })}
            />
          </div>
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
                message: "Invalid email format",
              },
            })}
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password", { required: "Password required" })}
          />
          <TextField
            label="Confirm Password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword", {
              required: "Confirm password required",
              validate: (value, formValues) =>
                value === formValues.password || "Passwords do not match",
            })}
          />

          <button
            type="submit"
            disabled={registerMutation.isPending}
            className="w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {registerMutation.isPending ? "Creating account..." : "Register"}
          </button>

          <p className="text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
