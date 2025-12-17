import { create } from 'zustand';

interface OnboardingState {
  step: number;
  biometrics: {
    age: string;
    weight: string;
    height: string;
    gender: string;
  };
  goal: string;
  injuries: string;
  equipment: string[];

  setStep: (step: number) => void;
  updateBiometrics: (data: Partial<OnboardingState['biometrics']>) => void;
  setGoal: (goal: string) => void;
  setInjuries: (injuries: string) => void;
  setEquipment: (equipment: string[]) => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 1,
  biometrics: { age: '', weight: '', height: '', gender: '' },
  goal: '',
  injuries: '',
  equipment: [],

  setStep: (step) => set({ step }),
  updateBiometrics: (data) => set((state) => ({ biometrics: { ...state.biometrics, ...data } })),
  setGoal: (goal) => set({ goal }),
  setInjuries: (injuries) => set({ injuries }),
  setEquipment: (equipment) => set({ equipment }),
}));
