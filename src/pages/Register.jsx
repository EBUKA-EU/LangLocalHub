// ...existing code...
//         background: "#fff",
//         borderRadius: 8,
//         boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
//       }}
//     >
//       <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>Register</h2>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <div style={{ marginBottom: "1rem" }}>
//           <label
//             htmlFor="firstName"
//             style={{ display: "block", marginBottom: 4 }}
//           >
//             First Name
//           </label>
//           <input
//             {...register("firstName", { required: "First Name required" })}
//             id="firstName"
//             type="text"
//             style={{
//               width: "100%",
//               padding: 8,
//               borderRadius: 4,
//               border: "1px solid #ccc",
//             }}
//             autoComplete="given-name"
//           />
//           {errors.firstName && (
//             <span style={{ color: "red", fontSize: "10px" }}>
//               {errors.firstName.message}
//             </span>
//           )}
//         </div>
//         <div style={{ marginBottom: "1rem" }}>
//           <label
//             htmlFor="lastName"
//             style={{ display: "block", marginBottom: 4 }}
//           >
//             Last Name
//           </label>
//           <input
//             {...register("lastName", { required: "Last Name required" })}
//             id="lastName"
//             type="text"
//             style={{
//               width: "100%",
//               padding: 8,
//               borderRadius: 4,
//               border: "1px solid #ccc",
//             }}
//             autoComplete="family-name"
//           />
//           {errors.lastName && (
//             <span style={{ color: "red", fontSize: "10px" }}>
//               {errors.lastName.message}
//             </span>
//           )}
//         </div>
//         <div style={{ marginBottom: "1rem" }}>
//           <label htmlFor="email" style={{ display: "block", marginBottom: 4 }}>
//             Email
//           </label>
//           <input
//             {...register("email", {
//               required: "Email required",
//               pattern: {
//                 value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                 message: "Invalid email format",
//               },
//             })}
//             id="email"
//             type="email"
//             style={{
//               width: "100%",
//               padding: 8,
//               borderRadius: 4,
//               border: "1px solid #ccc",
//             }}
//             autoComplete="email"
//           />
//           {errors.email && (
//             <span style={{ color: "red", fontSize: "10px" }}>
//               {errors.email.message}
//             </span>
//           )}
//         </div>
//         <div style={{ marginBottom: "1rem" }}>
//           <label
//             htmlFor="password"
//             style={{ display: "block", marginBottom: 4 }}
//           >
//             Password
//           </label>
//           <input
//             {...register("password", { required: "Password required" })}
//             id="password"
//             type="password"
//             style={{
//               width: "100%",
//               padding: 8,
//               borderRadius: 4,
//               border: "1px solid #ccc",
//             }}
//             autoComplete="new-password"
//           />
//           {errors.password && (
//             <span style={{ color: "red", fontSize: "10px" }}>
//               {errors.password.message}
//             </span>
//           )}
//         </div>
//         <div style={{ marginBottom: "1.5rem" }}>
//           <label
//             htmlFor="confirmPassword"
//             style={{ display: "block", marginBottom: 4 }}
//           >
//             Confirm Password
//           </label>
//           <input
//             {...register("confirmPassword", {
//               required: "Confirm Password required",
//               validate: (value) =>
//                 value === password || "Passwords do not match",
//             })}
//             id="confirmPassword"
//             type="password"
//             style={{
//               width: "100%",
//               padding: 8,
//               borderRadius: 4,
//               border: "1px solid #ccc",
//             }}
//             autoComplete="new-password"
//           />
//           {errors.confirmPassword && (
//             <span style={{ color: "red", fontSize: "10px" }}>
//               {errors.confirmPassword.message}
//             </span>
//           )}
//         </div>
//         <button
//           type="submit"
//           style={{
//             width: "100%",
//             padding: 10,
//             background: "#1976d2",
//             color: "#fff",
//             border: "none",
//             borderRadius: 4,
//             fontWeight: "bold",
//             fontSize: 16,
//             cursor: "pointer",
//           }}
//         >
//           Register
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Register;

import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { apiFetch } from "../api/apiClient";
import TextField from "../components/forms/TextField";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const password = watch("password");

  const registerMutation = useMutation({
    mutationFn: (payload) =>
      apiFetch("/register", { method: "POST", body: payload }),
    onSuccess: () => {
      navigate("/login", { replace: true });
    },
  });

  const onSubmit = (data) => {
    const { confirmPassword, ...dataToSubmit } = data;
    registerMutation.mutate(dataToSubmit);
  };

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
              validate: (value) =>
                value === password || "Passwords do not match",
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
