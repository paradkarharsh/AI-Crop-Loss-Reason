import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getGetDiseaseHistoryQueryOptions,
  type DiseaseDetectionResult,
  type ErrorResponse,
} from "@workspace/api-client-react";

export function useDetectDiseaseUpload() {
  const queryClient = useQueryClient();

  return useMutation<DiseaseDetectionResult, ErrorResponse, File>({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/disease/detect", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let errorData: ErrorResponse;
        try {
          errorData = await response.json();
        } catch {
          errorData = { error: "Upload Failed", message: "An unexpected error occurred during analysis." };
        }
        throw errorData;
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/disease/history"] });
    },
  });
}

export function useHistory() {
  return useQuery({
    ...getGetDiseaseHistoryQueryOptions(),
    staleTime: 1000 * 60 * 5,
  });
}
