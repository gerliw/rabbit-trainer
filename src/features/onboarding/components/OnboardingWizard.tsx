'use client';

import React, { useState } from 'react';
import { useOnboardingStore } from '@/stores/onboarding-store';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { ArrowLeft, ArrowRight, Camera, Check, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';

const STEPS = [
  { id: 1, title: 'Perfil' },
  { id: 2, title: 'Objetivos' },
  { id: 3, title: 'Equipo' }, // Equipment Scan
  { id: 4, title: 'Resumen' }
];

export const OnboardingWizard = () => {
  const { step, setStep } = useOnboardingStore();
  const router = useRouter();

  const handleNext = () => {
    if (step < STEPS.length) {
      setStep(step + 1);
    } else {
      router.push('/dashboard');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Progress Bar */}
        <div className="mb-8 flex justify-between items-center">
          {STEPS.map((s) => (
            <div key={s.id} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step >= s.id ? 'bg-orange-500 text-white' : 'bg-slate-800 text-slate-500'
              }`}>
                {step > s.id ? <Check className="h-4 w-4" /> : s.id}
              </div>
              <span className={`text-xs mt-2 ${step >= s.id ? 'text-slate-300' : 'text-slate-600'}`}>
                {s.title}
              </span>
            </div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{STEPS[step - 1].title}</CardTitle>
          </CardHeader>
          <CardContent className="min-h-[300px]">
            {step === 1 && <StepBiometrics />}
            {step === 2 && <StepGoals />}
            {step === 3 && <StepEquipment />}
            {step === 4 && <StepSummary />}
          </CardContent>
          <CardFooter className="justify-between">
            <AppButton variant="ghost" onClick={handleBack} disabled={step === 1}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Atrás
            </AppButton>
            <AppButton onClick={handleNext}>
              {step === STEPS.length ? 'Crear Plan' : 'Siguiente'}
              {step !== STEPS.length && <ArrowRight className="ml-2 h-4 w-4" />}
            </AppButton>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

// --- Sub-components (Steps) ---

const StepBiometrics = () => {
  const { biometrics, updateBiometrics } = useOnboardingStore();
  return (
    <div className="space-y-4">
      <AppInput
        label="Edad"
        type="number"
        value={biometrics.age}
        onChange={(e) => updateBiometrics({ age: e.target.value })}
        placeholder="Ej. 28"
      />
      <div className="grid grid-cols-2 gap-4">
        <AppInput
          label="Peso (kg)"
          type="number"
          value={biometrics.weight}
          onChange={(e) => updateBiometrics({ weight: e.target.value })}
          placeholder="75"
        />
        <AppInput
          label="Altura (cm)"
          type="number"
          value={biometrics.height}
          onChange={(e) => updateBiometrics({ height: e.target.value })}
          placeholder="180"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-300 mb-2 block">Género</label>
        <div className="flex gap-4">
          {['Masculino', 'Femenino', 'Otro'].map((g) => (
            <button
              key={g}
              onClick={() => updateBiometrics({ gender: g })}
              className={`flex-1 py-2 px-4 rounded-md border text-sm transition-colors ${
                biometrics.gender === g
                  ? 'bg-orange-500/20 border-orange-500 text-orange-500'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const StepGoals = () => {
  const { goal, setGoal } = useOnboardingStore();
  const goals = [
    { id: 'muscle', label: 'Ganar Músculo', desc: 'Hipertrofia y Volumen' },
    { id: 'strength', label: 'Ganar Fuerza', desc: 'Powerlifting / Fuerza Máxima' },
    { id: 'fatloss', label: 'Perder Grasa', desc: 'Déficit calórico y actividad' },
    { id: 'endurance', label: 'Resistencia', desc: 'Cardio y aguante' },
  ];

  return (
    <div className="space-y-3">
      {goals.map((g) => (
        <div
          key={g.id}
          onClick={() => setGoal(g.id)}
          className={`p-4 rounded-lg border cursor-pointer transition-all ${
            goal === g.id
              ? 'bg-orange-500/10 border-orange-500 ring-1 ring-orange-500'
              : 'bg-slate-950 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="font-medium text-slate-200">{g.label}</div>
          <div className="text-sm text-slate-500">{g.desc}</div>
        </div>
      ))}
    </div>
  );
};

const StepEquipment = () => {
  const { equipment, setEquipment } = useOnboardingStore();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock Equipment Detection
  const handleFileUpload = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setEquipment(['Mancuernas', 'Barra Olímpica', 'Banco Plano', 'Banda Elástica']);
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h4 className="text-lg font-medium text-slate-200 mb-2">Escanea tu Gimnasio</h4>
        <p className="text-sm text-slate-500 mb-6">Sube una foto de tu equipo y Rabbit identificará qué tienes disponible.</p>

        <div
          onClick={handleFileUpload}
          className="border-2 border-dashed border-slate-700 rounded-xl p-8 hover:bg-slate-900/50 hover:border-orange-500/50 transition-colors cursor-pointer flex flex-col items-center justify-center group"
        >
          {isAnalyzing ? (
            <div className="animate-pulse flex flex-col items-center">
              <Camera className="h-10 w-10 text-orange-500 mb-4 animate-bounce" />
              <span className="text-orange-500 font-medium">Analizando imagen con IA...</span>
            </div>
          ) : (
            <>
              <div className="h-12 w-12 bg-slate-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-orange-500/20 group-hover:text-orange-500 transition-colors">
                <Upload className="h-6 w-6" />
              </div>
              <span className="text-slate-300 font-medium">Sube una foto o video</span>
              <span className="text-xs text-slate-500 mt-2">JPG, PNG hasta 10MB</span>
            </>
          )}
        </div>
      </div>

      {equipment.length > 0 && (
        <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4">
          <label className="text-sm font-medium text-slate-400">Equipo Detectado:</label>
          <div className="flex flex-wrap gap-2">
            {equipment.map((item, idx) => (
              <span key={idx} className="bg-slate-800 text-slate-200 text-xs px-2 py-1 rounded-md border border-slate-700 flex items-center">
                <Check className="h-3 w-3 mr-1 text-green-500" /> {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const StepSummary = () => {
  const { biometrics, goal, equipment } = useOnboardingStore();

  return (
    <div className="space-y-4 text-sm">
      <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
        <h4 className="font-medium text-slate-300 mb-2">Perfil Físico</h4>
        <div className="grid grid-cols-2 gap-y-1 text-slate-500">
          <span>Edad: {biometrics.age}</span>
          <span>Peso: {biometrics.weight}kg</span>
          <span>Altura: {biometrics.height}cm</span>
          <span>Género: {biometrics.gender}</span>
        </div>
      </div>

      <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
        <h4 className="font-medium text-slate-300 mb-2">Objetivo</h4>
        <span className="text-orange-400 font-medium capitalize">{goal}</span>
      </div>

      <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
        <h4 className="font-medium text-slate-300 mb-2">Equipamiento ({equipment.length})</h4>
        <p className="text-slate-500">{equipment.join(', ') || 'Ninguno detectado'}</p>
      </div>
    </div>
  );
};
