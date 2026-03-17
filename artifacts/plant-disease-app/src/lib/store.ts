import { create } from 'zustand';
import type { DiseaseDetectionResult } from '@workspace/api-client-react/src/generated/api.schemas';

interface AppState {
  currentDetection: DiseaseDetectionResult | null;
  setCurrentDetection: (result: DiseaseDetectionResult | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentDetection: null,
  setCurrentDetection: (result) => set({ currentDetection: result }),
}));
