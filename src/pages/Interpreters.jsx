import { Outlet } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

const apiURL = "https://nestjs-backend-api-wotz.onrender.com";

export default function Interpreters() {
  const fetchInterpreters = async () => {
    const response = await fetch(`${apiURL}/interpreters`);
    if (!response.ok) throw new Error("Failed to fetch interpreters");
    return response.json();
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["interpreterCache"],
    queryFn: fetchInterpreters,
  });

  return <Outlet context={{ interpreters: data || [], isLoading, error }} />;
}
