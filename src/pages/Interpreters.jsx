import { Outlet } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

export default function Interpreters() {
  const fetchInterpreters = async () => {
    const response = await fetch(`${apiURL}/interpreters`);
    if (!response.ok) throw new Error("Failed to fetch interpreters");
    return response.json();
  };

  const {
    data: interpreters = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["interpreterCache"],
    queryFn: fetchInterpreters,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold">Interpreters</h1>
      <p>Welcome to the admin Interpreters.</p>
      <Outlet context={{ interpreters, isLoading, error }} />
    </div>
  );
}
