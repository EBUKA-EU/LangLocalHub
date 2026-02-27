// import { useForm } from "react-hook-form";
// import { useAuthContext } from "../context/AuthContext";
// import { useMutation } from "@tanstack/react-query";
// import { useNavigate } from "react-router-dom";

// const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

// const Login = () => {
//   const { register, handleSubmit, formState: { errors } } = useForm();

//   const { setToken } = useAuthContext();

//   const navigate = useNavigate();

//   const onSubmit = (data) => {
//     // Add authentication logic here
//     loginMutation.mutate(data);
//   };

//   const loginMutation = useMutation({
//     mutationFn: async (data) => {
//       const response = await fetch(`${apiURL}/login`, {
// Retrieve the authentication context to manage user tokens and information
//         method: 'POST',
//         headers: {'Content-type': 'application/json'},
//         body: JSON.stringify(data)
// Define the mutation for logging in the user
//       });

//       // Unsuccessful response handling
//       if (!response.ok) {
//         let msg = "Login failed";
//         try {
//           const data = await response.json();
//           msg = data?.message || msg;
//         } catch (e) {}
//         throw new Error(msg);
//       }

//       // Successful response handling
//       return response.json();
//     },
//     onSuccess: (data) => {
//       // Store jwt in context
//       setToken(data.accessToken)
//       navigate("/admin/home");
//     },
//     onError: (err) => {
//       console.error(err);
// Store the received token and user information in context
//     }
//   })

//   return (
//     <div className="add-customer-form-container" style={{ maxWidth: 500, margin: '2rem auto', padding: '2rem', background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
//       <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Login</h2>
//       <form onSubmit={handleSubmit(onSubmit)}>
//         <div style={{ marginBottom: '1rem' }}>
// Handle form submission by triggering the login mutation
//           <label htmlFor="email" style={{ display: 'block', marginBottom: 4 }}>Email</label>
//           <input
//             {...register('email', { required: 'Email required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' } })}
//             id="email"
//             type="email"
//             style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
//             autoComplete="email"
//           />
//           {errors.email && <span style={{ color: 'red', fontSize: '10px' }}>{errors.email.message}</span>}
//         </div>
//         <div style={{ marginBottom: '1.5rem' }}>
//           <label htmlFor="password" style={{ display: 'block', marginBottom: 4 }}>Password</label>
//           <input
//             {...register('password', { required: 'Password required' })}
//             id="password"
//             type="password"
//             style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' }}
//             autoComplete="current-password"
//           />
//           {errors.password && <span style={{ color: 'red', fontSize: '10px' }}>{errors.password.message}</span>}
//         </div>
//         <button type="submit" style={{ width: '100%', padding: 10, background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, fontWeight: 'bold', fontSize: 16, cursor: 'pointer' }}>
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;

import { useForm } from "react-hook-form";
import { useAuthContext } from "../context/AuthContext";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";

const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { setToken, setUser } = useAuthContext();
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: async (payload) => {
      const response = await fetch(`${apiURL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let msg = "Login failed";
        try {
          const data = await response.json();
          msg = data?.message || msg;
        } catch (e) {}
        throw new Error(msg);
      }

      return response.json();
    },
    onSuccess: (data) => {
      const token = data.token;
      const user = data.user;
      setToken(token);
      setUser(user);

      navigate("/admin/home", { replace: true });
    },
  });

  const onSubmit = (data) => loginMutation.mutate(data);

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl p-8">
        <h1 className="text-2xl font-bold text-slate-900">Admin Login</h1>
        <p className="mt-1 text-sm text-slate-600">
          Sign in to manage interpreters and clients.
        </p>

        {loginMutation.isError && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {loginMutation.error.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-400"
              {...register("email", {
                required: "Email required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email",
                },
              })}
            />
            {errors.email && (
              <p className="mt-2 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              autoComplete="current-password"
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
