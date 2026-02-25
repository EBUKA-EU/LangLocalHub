// import { useForm } from "react-hook-form";
// import { useMutation } from "@tanstack/react-query";
// import { useAuthContext } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";

// const Register = () => {
//   const apiURL = "https://nestjs-backend-api-wotz.onrender.com";
//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm();

//   const { setToken } = useAuthContext();

//   const navigate = useNavigate();

//   const onSubmit = (data) => {
//     // Add registration logic here
//     const { confirmPassword, ...dataToSubmit } = data; // Exclude confirmPassword from submission
//     console.log("Registration data:", dataToSubmit);
//     registerMutation.mutate(dataToSubmit);
//     //navigate somewhere else
//     navigate("/login");
//   };

//   const registerMutation = useMutation({
//     mutationFn: async (data) => {
//       const response = await fetch(`${apiURL}/register`, {
//         method: "POST",
//         headers: { "Content-type": "application/json" },
//         body: JSON.stringify(data),
//       });
//       // Unsuccessful response handling
//       if (!response.ok) throw new Error(response.statusText);

//       // Successful response handling
//       return response.json();
//     },
//     onSuccess: (data) => {
//       // Store jwt in context
//       setToken(data.accessToken);
//       console.log(data.accessToken);
//       navigate("/login");
//     },
//     onError: (err) => {
//       console.error(err);
//     },
//   });

//   const password = watch("password", "");

//   return (
//     <div
//       className="add-customer-form-container"
//       style={{
//         maxWidth: 500,
//         margin: "2rem auto",
//         padding: "2rem",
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
import { useAuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

export default function Register() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const { setToken } = useAuthContext();
  const navigate = useNavigate();

  const password = watch("password");

  const registerMutation = useMutation({
    mutationFn: async (payload) => {
      const response = await fetch(`${apiURL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let msg = "Registration failed";
        try {
          const data = await response.json();
          msg = data?.message || msg;
        } catch (e) {}
        throw new Error(msg);
      }

      return response.json();
    },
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
        <h1 className="text-2xl font-bold text-slate-900">
          Create Admin Account
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Register to manage interpreters and clients.
        </p>

        {registerMutation.isError && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {registerMutation.error.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          {/* First + Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">
                First Name
              </label>
              <input
                type="text"
                placeholder="John"
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400"
                {...register("firstName", { required: "First name required" })}
              />
              {errors.firstName && (
                <p className="mt-2 text-xs text-red-600">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Doe"
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400"
                {...register("lastName", { required: "Last name required" })}
              />
              {errors.lastName && (
                <p className="mt-2 text-xs text-red-600">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400"
              {...register("email", {
                required: "Email required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
            />
            {errors.email && (
              <p className="mt-2 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400"
              {...register("password", { required: "Password required" })}
            />
            {errors.password && (
              <p className="mt-2 text-xs text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400"
              {...register("confirmPassword", {
                required: "Confirm password required",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />
            {errors.confirmPassword && (
              <p className="mt-2 text-xs text-red-600">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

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