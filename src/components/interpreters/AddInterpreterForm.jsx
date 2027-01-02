// Page for adding an interpreter
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/useAuthContext";
import { apiFetch } from "../../api/apiClient";
import InterpreterForm from "./InterpreterForm";
import { toFormValues } from "./interpreterFormData";
import { usePageTitle } from "../../pages/usePageTitle";

export default function AddInterpreterForm() {
  usePageTitle("Add interpreter");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { token } = useAuthContext();

  const createMutation = useMutation({
    mutationFn: (payload) =>
      apiFetch("/interpreters", { method: "POST", token, body: payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["interpreters"] });
      navigate("/admin/interpreters");
    },
  });

  return (
    <InterpreterForm
      title="Add New Interpreter"
      description="Create an interpreter record."
      defaultValues={toFormValues()}
      onSubmit={createMutation.mutate}
      submitLabel="Create"
      isSaving={createMutation.isPending}
      error={
        createMutation.isError &&
        `Create failed: ${createMutation.error.message}`
      }
    />
  );
}
