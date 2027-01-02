// Page for editing an interpreter
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthContext } from "../../context/useAuthContext";
import { apiFetch } from "../../api/apiClient";
import InterpreterForm from "./InterpreterForm";
import { toFormValues } from "./interpreterFormData";
import { usePageTitle } from "../../pages/usePageTitle";

export default function EditInterpreter() {
  usePageTitle("Edit interpreter");
  const navigate = useNavigate();
  const { id: interpreterId } = useParams();
  const queryClient = useQueryClient();
  const { token } = useAuthContext();

  const {
    data: interpreterData,
    error,
    isFetchedAfterMount,
  } = useQuery({
    queryKey: ["interpreter", interpreterId],
    queryFn: () => apiFetch(`/interpreters/${interpreterId}`, { token }),
  });

  const patchMutation = useMutation({
    mutationFn: (payload) =>
      apiFetch(`/interpreters/${interpreterId}`, {
        method: "PATCH",
        token,
        body: payload,
      }),

    onMutate: async (payload) => {
      await queryClient.cancelQueries({ queryKey: ["interpreters"] });
      await queryClient.cancelQueries({
        queryKey: ["interpreter", interpreterId],
      });

      const previousInterpreterList = queryClient.getQueryData([
        "interpreters",
      ]);
      const previousInterpreterDetail = queryClient.getQueryData([
        "interpreter",
        interpreterId,
      ]);

      queryClient.setQueryData(["interpreters"], (existingList = []) =>
        Array.isArray(existingList)
          ? existingList.map((existingInterpreter) =>
              existingInterpreter._id === interpreterId
                ? { ...existingInterpreter, ...payload }
                : existingInterpreter,
            )
          : existingList,
      );

      queryClient.setQueryData(
        ["interpreter", interpreterId],
        (existingDetail) => ({
          ...(existingDetail || {}),
          ...payload,
        }),
      );

      return { previousInterpreterList, previousInterpreterDetail };
    },

    onError: (_error, _payload, context) => {
      if (context?.previousInterpreterList) {
        queryClient.setQueryData(
          ["interpreters"],
          context.previousInterpreterList,
        );
      }
      if (context?.previousInterpreterDetail) {
        queryClient.setQueryData(
          ["interpreter", interpreterId],
          context.previousInterpreterDetail,
        );
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["interpreters"] });
      queryClient.invalidateQueries({
        queryKey: ["interpreter", interpreterId],
      });
      navigate("/admin/interpreters");
    },
  });

  if (error) return <p className="p-4">An error occurred - {error.message}</p>;
  // The form reads its values once, so wait for the latest record, not a cached copy
  if (!isFetchedAfterMount)
    return <p className="p-4">Loading interpreter...</p>;

  return (
    <InterpreterForm
      title="Edit Interpreter"
      description="Update profile, languages, badges, performance and calls."
      defaultValues={toFormValues(interpreterData)}
      onSubmit={patchMutation.mutate}
      submitLabel="Save changes"
      isSaving={patchMutation.isPending}
      error={
        patchMutation.isError && `Update failed: ${patchMutation.error.message}`
      }
    />
  );
}
