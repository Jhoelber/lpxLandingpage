import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

type TextBlock = {
  title: string;
  body: string;
};

type WorkflowStep = TextBlock & {
  number: string;
};

type Feature = {
  label: string;
  detail: string;
};

const pillars: TextBlock[] = [
  {
    title: "Hardware premium",
    body: "Totem vertical slim, preparado para ambientes públicos, com presença limpa em recepções, salas do empreendedor e pontos de atendimento.",
  },
  {
    title: "Software sob medida",
    body: "Interface touch personalizada para cada instituição, com atalhos, sistemas, documentos e orientações organizados para uso simples.",
  },
  {
    title: "Gestão remota",
    body: "Painel administrativo para atualizar conteúdos, reorganizar acessos e manter a experiência alinhada à rotina do atendimento.",
  },
];

const steps: WorkflowStep[] = [
  {
    number: "01",
    title: "O usuário toca no menu visual",
    body: "Categorias claras substituem orientação repetitiva no balcão.",
  },
  {
    number: "02",
    title: "Escolhe o serviço ou atalho",
    body: "Sistemas, páginas públicas, documentos e instruções ficam centralizados.",
  },
  {
    number: "03",
    title: "Conclui com mais autonomia",
    body: "O cidadão acessa, imprime quando necessário ou segue para o atendimento certo.",
  },
];

const features: Feature[] = [
  {
    label: "Interface touch personalizada",
    detail: "Menus e atalhos com identidade visual da instituição.",
  },
  {
    label: "Atalhos para serviços digitais",
    detail: "Portais, sistemas e orientações reunidos no mesmo ponto.",
  },
  {
    label: "Atualização remota de conteúdos",
    detail: "Equipe gestora altera links, avisos e fluxos sem deslocamento.",
  },
  {
    label: "Modo kiosk seguro",
    detail: "Navegação controlada para uso público e atendimento assistido.",
  },
  {
    label: "Possibilidade de impressão",
    detail: "Comprovantes, orientações ou documentos quando o fluxo exigir.",
  },
];

const applications: string[] = [
  "Prefeituras",
  "Salas do Empreendedor",
  "Secretarias municipais",
  "SINE",
  "Recepções institucionais",
  "Pontos de atendimento ao cidadão",
];

function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    videoRef.current?.load();
  }, []);

  useEffect(() => {
    if (!ready) return undefined;

    let frame = 0;
    let lastProgress = -1;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return undefined;

    video.muted = true;
    video.controls = false;
    video.load();
    video.pause();

    const durationScale = 0.95;
    section.style.minHeight = `calc(100dvh + ${durationScale * 100}dvh)`;

    const syncVideo = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(Math.max((0 - rect.top) / scrollable, 0), 1);

      if (Math.abs(progress - lastProgress) > 0.001) {
        const time = progress * (video.duration || 1);
        video.currentTime = time;
        lastProgress = progress;
      }

      frame = window.requestAnimationFrame(syncVideo);
    };

    frame = window.requestAnimationFrame(syncVideo);
    return () => window.cancelAnimationFrame(frame);
  }, [ready]);

  return (
    <section ref={sectionRef} className="scroll-hero relative bg-lpx-950 text-white">
      <div className="hero-sticky sticky top-0 grid min-h-[100dvh] overflow-hidden bg-lpx-950 px-5 pb-14 pt-24 md:px-12 lg:px-16">
        <video
          ref={videoRef}
          className="hero-video absolute inset-0 h-full w-full object-cover object-center"
          poster="/assets/hero-poster-mobile.jpg"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onLoadedMetadata={() => setReady(true)}
          onLoadedData={() => setReady(true)}
        >
          <source src="/assets/hero-scroll-mobile-keyframes.mp4" media="(max-width: 767px)" type="video/mp4" />
          <source src="/assets/hero-scroll-desktop-composite.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,16,13,.90),rgba(10,16,13,.58)_42%,rgba(10,16,13,.16)),linear-gradient(0deg,rgba(10,16,13,.74),rgba(10,16,13,.12)_54%,rgba(10,16,13,.30))]" />

        <header className="absolute inset-x-0 top-0 z-20 flex min-h-18 items-center justify-between border-b border-white/10 bg-lpx-950/35 px-5 py-3 backdrop-blur-xl md:px-12 lg:px-16">
          <a href="#solucao" className="flex items-center gap-3 font-extrabold tracking-normal">
            <span className="grid h-10 w-12 place-items-center rounded-xl bg-lpx-600 text-sm font-black text-white">LPX</span>
            <span className="hidden sm:inline">Desenvolvimento e Inovação</span>
          </a>
          <nav className="flex items-center gap-1 text-sm text-white/78 md:text-base">
            <a className="hidden rounded-full px-4 py-3 lg:inline-flex" href="#solucao">Solução</a>
            <a className="hidden rounded-full px-4 py-3 lg:inline-flex" href="#funciona">Como funciona</a>
            <a className="hidden rounded-full px-4 py-3 lg:inline-flex" href="#recursos">Recursos</a>
            <a className="rounded-full bg-white px-5 py-3 font-extrabold text-lpx-950" href="#contato">Apresentar projeto</a>
          </nav>
        </header>

        <div className="relative z-10 grid max-w-[1500px] content-center">
          <p className="mb-5 text-xs font-black uppercase tracking-[0.14em] text-white/82">Totem institucional</p>
          <h1 className="max-w-[11ch] text-[clamp(2.05rem,8.8vw,4rem)] font-black leading-[.92] tracking-normal md:text-[clamp(3.4rem,8vw,8.4rem)] md:leading-[.88]">
            Autoatendimento inteligente para serviços públicos
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/82 md:text-xl">
            Totens touch screen com software personalizado, painel remoto e experiência simples para aproximar cidadãos dos serviços digitais.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="rounded-full bg-white px-7 py-4 font-black text-lpx-950 shadow-2xl shadow-black/20 transition active:translate-y-px" href="#solucao">
              Conhecer solução
            </a>
            <a className="rounded-full border border-white/28 px-7 py-4 font-black text-white backdrop-blur-xl transition active:translate-y-px" href="#recursos">
              Ver funcionalidades
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-5 right-5 z-10 hidden flex-wrap gap-2 md:flex lg:left-16 lg:right-16">
          {["Tela touch", "Painel remoto", "Modo kiosk", "Impressão", "Atalhos personalizados"].map((item) => (
            <span key={item} className="rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-bold text-white/86 backdrop-blur-xl">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlatformSection() {
  return (
    <section id="solucao" className="px-5 py-28 md:px-12 md:py-40 lg:px-16">
      <div className="mx-auto grid max-w-[1540px] gap-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-28">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-5 text-xs font-black uppercase tracking-[0.14em] text-lpx-700">Solução completa</p>
          <h2 className="max-w-[10ch] text-[clamp(3.4rem,7vw,8rem)] font-black leading-[.86] tracking-normal">
            Não é só um totem. É uma plataforma de atendimento.
          </h2>
        </div>

        <div className="grid content-start border-t border-zinc-300/80 pt-3">
          <p className="mb-12 max-w-2xl text-2xl font-black leading-tight tracking-normal text-zinc-900 md:text-4xl">
            A entrega combina engenharia física, interface pública e operação online em um sistema único.
          </p>
          {pillars.map((pillar, index) => (
            <article key={pillar.title} className="grid gap-8 border-b border-zinc-300/80 py-10 md:grid-cols-[112px_1fr]">
              <span className="font-mono text-xs font-black text-lpx-700">{String(index + 1).padStart(2, "0")} / 03</span>
              <div>
                <h3 className="text-3xl font-black tracking-normal md:text-5xl">{pillar.title}</h3>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600">{pillar.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkflowSection() {
  return (
    <section id="funciona" className="bg-lpx-950 px-5 py-28 text-white md:px-12 md:py-40 lg:px-16">
      <div className="mx-auto max-w-[1540px]">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <h2 className="max-w-[11ch] text-[clamp(3.2rem,6.2vw,7.4rem)] font-black leading-[.88] tracking-normal">
            Do balcão para a autonomia do cidadão
          </h2>
          <p className="max-w-xl self-end text-xl leading-9 text-white/68">
            O totem orienta tarefas simples e repetitivas, reduz filas e libera servidores para atendimentos que exigem apoio humano.
          </p>
        </div>

        <div className="mt-20 grid gap-0 border-y border-white/16 lg:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="relative py-12 lg:min-h-[420px] lg:border-r lg:border-white/16 lg:pr-12 [&:last-child]:border-r-0 lg:[&:not(:first-child)]:pl-12">
              <span className="block font-mono text-[clamp(5rem,9vw,10rem)] font-black leading-none text-white/12">
                {step.number}
              </span>
              <h3 className="-mt-7 max-w-sm text-3xl font-black leading-tight tracking-normal md:text-4xl">
                {step.title}
              </h3>
              <p className="mt-6 max-w-sm text-lg leading-8 text-white/62">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="recursos" className="px-5 py-28 md:px-12 md:py-40 lg:px-16">
      <div className="mx-auto grid max-w-[1540px] gap-20 lg:grid-cols-[.82fr_1.18fr]">
        <div>
          <p className="mb-5 text-xs font-black uppercase tracking-[0.14em] text-lpx-700">Funcionalidades</p>
          <h2 className="max-w-[10ch] text-[clamp(3rem,5.8vw,6.8rem)] font-black leading-[.9] tracking-normal">
            Recursos para operar no mundo real
          </h2>
        </div>

        <div className="border-t border-zinc-300">
          {features.map((feature) => (
            <article key={feature.label} className="group grid gap-4 border-b border-zinc-300 py-8 md:grid-cols-[.75fr_1fr] md:py-10">
              <h3 className="text-2xl font-black leading-tight tracking-normal transition group-hover:text-lpx-700 md:text-4xl">{feature.label}</h3>
              <p className="max-w-xl text-lg leading-8 text-zinc-600">{feature.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="px-5 pb-28 md:px-12 md:pb-40 lg:px-16">
      <div className="mx-auto max-w-[1540px]">
        <div className="border-y border-zinc-300 py-12 md:py-16">
          <p className="max-w-[17ch] text-[clamp(3.3rem,8vw,10rem)] font-black leading-[.86] tracking-normal">
            Menos filas. Mais autonomia. Atendimento organizado.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[.6fr_1.4fr]">
          <p className="max-w-md text-lg leading-8 text-zinc-600">
            A LPX foi pensada para pontos públicos com grande fluxo, onde orientação simples consome tempo de equipe e atrasa o cidadão.
          </p>
          <div className="grid gap-x-10 gap-y-4 md:grid-cols-2">
            {applications.map((item) => (
              <span key={item} className="border-t border-zinc-300 pt-4 text-2xl font-black tracking-normal text-zinc-900 md:text-4xl">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DifferenceSection() {
  return (
    <section className="bg-[#eef2ed] px-5 py-28 md:px-12 md:py-40 lg:px-16">
      <div className="mx-auto grid max-w-[1540px] items-center gap-16 lg:grid-cols-[.9fr_1.1fr] lg:gap-28">
        <div className="relative mx-auto aspect-[9/16] w-[min(360px,76vw)] rounded-[2rem] bg-[linear-gradient(135deg,#fff,#dce1dc_58%,#101611_59%)] p-4 shadow-[0_34px_100px_rgba(31,49,39,.18)]">
          <div className="grid h-full content-center rounded-[1.4rem] bg-[linear-gradient(145deg,rgba(35,108,81,.9),rgba(17,73,53,.98))] p-8 text-white">
            <span className="text-xs font-black uppercase tracking-[0.12em]">Serviços digitais</span>
            <strong className="mt-5 max-w-[8ch] text-4xl font-black leading-none tracking-normal">Escolha o atendimento</strong>
            <div className="mt-8 grid gap-3">
              {["Documentos", "Empreendedor", "Agendamento", "Orientações"].map((label) => (
                <span key={label} className="rounded-xl bg-white/14 px-4 py-3 font-bold">{label}</span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p className="mb-5 text-xs font-black uppercase tracking-[0.14em] text-lpx-700">Diferencial LPX</p>
          <h2 className="max-w-[12ch] text-[clamp(3.1rem,6vw,7rem)] font-black leading-[.9] tracking-normal">
            Produto físico, software e gestão em uma entrega só.
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
            A LPX cria a experiência completa para a realidade de cada instituição: visual customizado, atalhos úteis, fluxo simples e operação pensada para uso diário.
          </p>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="contato" className="grid justify-items-center bg-white px-5 py-24 text-center md:px-12 md:py-32 lg:px-16">
      <h2 className="max-w-4xl text-[clamp(2.8rem,5.4vw,6rem)] font-black leading-[.92] tracking-normal">
        Leve autoatendimento inteligente para a sua instituição.
      </h2>
      <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-600">
        Uma solução pronta para pitch, proposta comercial e implantação em espaços públicos com grande fluxo de atendimento.
      </p>
      <a className="mt-9 rounded-full bg-lpx-700 px-8 py-4 font-black text-white transition active:translate-y-px" href="mailto:contato@lpx.dev.br?subject=Quero%20conhecer%20o%20totem%20LPX">
        Solicitar apresentação
      </a>
    </section>
  );
}

function App() {
  return (
    <main>
      <Hero />
      <PlatformSection />
      <WorkflowSection />
      <FeaturesSection />
      <ImpactSection />
      <DifferenceSection />
      <FinalCta />
    </main>
  );
}

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(<App />);
