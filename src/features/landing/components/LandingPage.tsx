import React from 'react';
import { AppButton } from '@/components/ui/AppButton';
import { ArrowRight, Bot, CheckCircle2, Eye, LineChart, Zap, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-orange-500/30">
      {/* Navbar Simple */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight">
            Rabbit<span className="text-orange-500">Trainer</span>
          </div>
          <div className="flex gap-4">
            <Link href="/login">
              <AppButton variant="ghost" size="sm">Log In</AppButton>
            </Link>
            <Link href="/onboarding">
              <AppButton variant="primary" size="sm">Empezar</AppButton>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm font-medium text-orange-400 mb-8 backdrop-blur-sm">
          <Zap className="mr-2 h-4 w-4" />
          Nueva Tecnología V1.0 - Entrenador AI Multimodal
        </div>

        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 bg-gradient-to-br from-white via-slate-200 to-slate-500 bg-clip-text text-transparent">
          Tu Entrenador Personal.<br />
          <span className="text-orange-500">Disponible 24/7.</span>
        </h1>

        <p className="text-lg lg:text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
          Rabbit no es solo una app. Es un agente inteligente que ve cómo entrenas,
          escucha cómo te sientes y adapta tu plan en tiempo real.
          Sin formularios aburridos, solo resultados.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link href="/onboarding">
            <AppButton size="lg" className="w-full sm:w-auto" icon={ArrowRight}>
              Crear mi Plan Gratis
            </AppButton>
          </Link>
          <AppButton variant="secondary" size="lg" className="w-full sm:w-auto">
            Ver Demo
          </AppButton>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 bg-slate-900/50 border-y border-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Bot}
              title="Chat Natural"
              desc="Habla con Rabbit como con un humano. Dile 'Me duele la rodilla' y ajustará tu rutina al instante."
            />
            <FeatureCard
              icon={Eye}
              title="Corrección por Visión"
              desc="Sube un video de tu sentadilla. Rabbit analizará tu biomecánica y te dará feedback preciso."
            />
            <FeatureCard
              icon={LineChart}
              title="Progreso Inteligente"
              desc="Olvida el Excel. Rabbit rastrea tus cargas, calcula tu 1RM y asegura la sobrecarga progresiva."
            />
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-12">Entrenamiento de Élite, Precio Accesible</h2>
        <div className="grid md:grid-cols-2 gap-8 text-left">
          <PricingCard
            title="Starter"
            price="Gratis"
            features={["Rutinas Generadas por IA", "Chat de Texto Básico", "Registro de Progreso"]}
          />
          <PricingCard
            title="Pro Athlete"
            price="$9.99/mes"
            isPopular
            features={["Análisis de Video Ilimitado", "Modo Voz en Vivo", "Nutrición con Foto", "Memoria a Largo Plazo"]}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© 2024 Rabbit Trainer AI. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }: { icon: LucideIcon, title: string, desc: string }) => (
  <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 hover:border-orange-500/50 transition-colors group">
    <div className="h-12 w-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="text-xl font-bold mb-3 text-slate-100">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

const PricingCard = ({ title, price, features, isPopular }: { title: string, price: string, features: string[], isPopular?: boolean }) => (
  <div className={cn("p-8 rounded-2xl border flex flex-col relative", isPopular ? "bg-slate-900 border-orange-500/50" : "bg-slate-950 border-slate-800")}>
    {isPopular && <span className="absolute top-0 right-0 bg-orange-600 text-white text-xs px-3 py-1 rounded-bl-lg rounded-tr-lg font-bold">RECOMENDADO</span>}
    <h3 className="text-lg font-medium text-slate-400 mb-2">{title}</h3>
    <div className="text-4xl font-bold text-slate-50 mb-6">{price}</div>
    <ul className="space-y-4 mb-8 flex-1">
      {features.map((f, i) => (
        <li key={i} className="flex items-center text-slate-300 text-sm">
          <CheckCircle2 className="mr-3 h-5 w-5 text-orange-500" />
          {f}
        </li>
      ))}
    </ul>
    <AppButton variant={isPopular ? 'primary' : 'secondary'} className="w-full">
      Elegir Plan
    </AppButton>
  </div>
);
