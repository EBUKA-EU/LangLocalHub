import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/AuthContext";

const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

export default function AddInterpreterForm() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { token } = useAuthContext();

  const mutation = useMutation({
    mutationFn: async (data) => {
      const response = await fetch(`${apiURL}/interpreters`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to create interpreter");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["interpreterCache"] });
      navigate("/admin/interpreters");
    },
    onError: (error) => console.log("Error adding interpreter:", error),
  });

  const processData = (data) => mutation.mutate(data);

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "2rem auto",
        padding: "2rem",
        background: "#fff",
        borderRadius: 8,
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        Add New Interpreter
      </h2>

      <form onSubmit={handleSubmit(processData)}>
        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: 4 }}>
            First Name
          </label>
          <input
            {...register("firstName", { required: true })}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
          />
          {errors.firstName && (
            <span style={{ color: "red", fontSize: 10 }}>
              First name is required
            </span>
          )}
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "block", marginBottom: 4 }}>Last Name</label>
          <input
            {...register("lastName", { required: true })}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
          />
          {errors.lastName && (
            <span style={{ color: "red", fontSize: 10 }}>
              Last name is required
            </span>
          )}
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button
            type="submit"
            style={{
              flex: 1,
              padding: 10,
              background: "#1976d2",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              fontWeight: "bold",
              fontSize: 16,
            }}
          >
            Add Interpreter
          </button>
          <button
            type="button"
            style={{
              flex: 1,
              padding: 10,
              background: "#aaa",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              fontWeight: "bold",
              fontSize: 16,
            }}
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
