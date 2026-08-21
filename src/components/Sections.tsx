import { useEffect, useRef } from "react";
import sala1200Avif from "../assets/sala-empreendedor-1200.avif";
import sala1200Webp from "../assets/sala-empreendedor-1200.webp";
import sala480Avif from "../assets/sala-empreendedor-480.avif";
import sala480Webp from "../assets/sala-empreendedor-480.webp";
import sala768Avif from "../assets/sala-empreendedor-768.avif";
import sala768Webp from "../assets/sala-empreendedor-768.webp";
import totem360Mp4 from "../assets/totem-360.mp4";
import totem360Webm from "../assets/totem-360.webm";
import dimensions1024Avif from "../assets/totem-dimensoes-1024.avif";
import dimensions1024Webp from "../assets/totem-dimensoes-1024.webp";
import dimensions1672Avif from "../assets/totem-dimensoes-1672.avif";
import dimensions1672Webp from "../assets/totem-dimensoes-1672.webp";
import dimensions640Avif from "../assets/totem-dimensoes-640.avif";
import dimensions640Webp from "../assets/totem-dimensoes-640.webp";
import {
  audiences,
  implementationSteps,
  managementFeatures,
  operationalFeatures,
  pillars,
  problems,
  softwareExperiences,
  workflow,
  type NumberedItem,
} from "../content";

const contactHref =
  "https://wa.me/5543996619529?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20a%20solu%C3%A7%C3%A3o%20de%20totens%20da%20LPX.";

const phoneHref = "tel:+5543996619529";
const emailHref = "mailto:atendimento@lpxtech.com.br";

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p className={`section-eyebrow ${light ? "text-lpx-300" : "text-lpx-700"}`}>
      {children}
    </p>
  );
}

function NumberedRows({ items, light = false }: { items: NumberedItem[]; light?: boolean }) {
  return (
    <div className={`border-t ${light ? "border-white/18" : "border-zinc-300"}`}>
      {items.map((item) => (
        <article
          key={`${item.number}-${item.title}`}
          className={`grid gap-5 border-b py-7 sm:grid-cols-[7.5rem_1fr] sm:gap-8 md:py-10 ${
            light ? "border-white/18" : "border-zinc-300"
          }`}
        >
          <span className={`font-mono text-xs font-black uppercase tracking-[.1em] ${light ? "text-lpx-300" : "text-lpx-700"}`}>
            {item.number}
          </span>
          <div>
            <h3 className="text-[clamp(1.65rem,4vw,3.25rem)] font-black leading-[1.02] tracking-[-0.035em]">
              {item.title}
            </h3>
            <p className={`mt-4 max-w-2xl text-base leading-7 md:text-lg md:leading-8 ${light ? "text-white/65" : "text-zinc-600"}`}>
              {item.body}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProblemSection() {
  return (
    <section className="section-shell bg-[#f7f8f5]">
      <div className="section-wrap grid gap-14 lg:grid-cols-[.92fr_1.08fr] lg:gap-24">
        <div>
          <Eyebrow>O desafio</Eyebrow>
          <h2 className="display-title max-w-[11ch]">Nem todo serviço público precisa começar no balcão.</h2>
          <p className="section-lead mt-7 max-w-2xl">
            Consultas, orientações, documentos e acessos simples ainda consomem tempo de cidadãos e equipes de atendimento. O autoatendimento organiza essas jornadas antes que elas precisem chegar ao servidor.
          </p>
        </div>
        <NumberedRows items={problems} />
      </div>
    </section>
  );
}

export function PlatformSection() {
  return (
    <section id="solucao" className="section-shell bg-white">
      <div className="section-wrap grid gap-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Solução completa</Eyebrow>
          <h2 className="display-title max-w-[10ch]">Não é só um totem. É uma plataforma de atendimento.</h2>
          <p className="section-lead mt-7 max-w-xl">
            Uma única entrega combina engenharia física, experiência para o cidadão e operação digital.
          </p>
        </div>
        <NumberedRows items={pillars} />
      </div>
    </section>
  );
}

export function RealProjectsSection() {
  return (
    <section id="projetos" className="projects-section section-shell bg-lpx-950 text-white">
      <div className="section-wrap">
        <div className="grid gap-8 border-b border-white/18 pb-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <Eyebrow light>Projetos reais</Eyebrow>
            <h2 className="display-title max-w-[15ch]">Do projeto para o atendimento real.</h2>
          </div>
          <p className="section-lead max-w-2xl text-white/68 lg:justify-self-end">
            A mesma plataforma assume diferentes funções conforme o setor, mantendo uma base tecnológica comum e uma experiência adaptada ao serviço oferecido.
          </p>
        </div>

        <article className="grid gap-8 pt-10 lg:grid-cols-[minmax(0,480px)_1fr] lg:gap-16">
          <figure className="aspect-[3/4] w-full max-w-[480px] overflow-hidden bg-black">
            <picture className="block h-full">
              <source
                srcSet={`${sala480Avif} 480w, ${sala768Avif} 768w, ${sala1200Avif} 1200w`}
                sizes="(max-width: 1023px) calc(100vw - 40px), 480px"
                type="image/avif"
              />
              <source
                srcSet={`${sala480Webp} 480w, ${sala768Webp} 768w, ${sala1200Webp} 1200w`}
                sizes="(max-width: 1023px) calc(100vw - 40px), 480px"
                type="image/webp"
              />
              <img
                src={sala480Webp}
                alt="Totem da Sala do Empreendedor instalado em ambiente de atendimento público em Jacarezinho, Paraná"
                width="1200"
                height="1600"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </picture>
          </figure>
          <div className="flex flex-col border-t border-white/18 pt-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <div>
              <span className="font-mono text-xs font-black uppercase tracking-[.12em] text-lpx-300">Caso 01 / Em operação</span>
              <h3 className="text-[clamp(2.1rem,5vw,5.5rem)] font-black leading-[.9] tracking-[-0.045em]">Sala do Empreendedor</h3>
              <p className="mt-6 max-w-lg text-lg leading-8 text-white/66">
                Acesso simplificado a serviços, orientações e ferramentas voltadas ao empreendedor.
              </p>
            </div>

            <dl className="mt-10 grid border-t border-white/18 sm:grid-cols-3 lg:mt-auto">
              {[
                ["Base", "Equipamento LPX"],
                ["Experiência", "Software personalizado"],
                ["Operação", "Atendimento presencial"],
              ].map(([term, detail]) => (
                <div key={term} className="border-b border-white/18 py-5 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
                  <dt className="text-xs font-black uppercase tracking-[.12em] text-lpx-300">{term}</dt>
                  <dd className="mt-2 font-bold text-white/82">{detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-t border-white/18 pt-6">
              <p className="text-xs font-black uppercase tracking-[.12em] text-lpx-300">Contato comercial LPX</p>
              <div className="mt-3 flex flex-col items-start gap-2">
                <a className="text-2xl font-black tracking-[-0.025em] transition hover:text-lpx-300 md:text-3xl" href={phoneHref}>
                  (43) 9 9661-9529
                </a>
                <a className="text-base font-bold text-white/70 transition hover:text-white md:text-lg" href={emailHref}>
                  atendimento@lpxtech.com.br
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section id="como-funciona" className="section-shell bg-[#eef2ed]">
      <div className="section-wrap">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <Eyebrow>Como funciona</Eyebrow>
            <h2 className="display-title max-w-[11ch]">Do balcão para a autonomia do cidadão.</h2>
          </div>
          <div>
            <p className="section-lead max-w-2xl">
              A plataforma reúne serviços, orienta a jornada e encaminha somente o que realmente exige apoio humano.
            </p>
            <p className="mt-5 border-l-2 border-lpx-600 pl-5 font-extrabold leading-7 text-zinc-900">
              O objetivo não é substituir o servidor público, mas retirar do balcão etapas simples e repetitivas.
            </p>
          </div>
        </div>
        <div className="mt-14 md:mt-20">
          <NumberedRows items={workflow} />
        </div>
      </div>
    </section>
  );
}

export function SoftwareSection() {
  return (
    <section className="section-shell bg-white">
      <div className="section-wrap grid gap-14 lg:grid-cols-[.92fr_1.08fr] lg:gap-24">
        <div>
          <Eyebrow>Software personalizável</Eyebrow>
          <h2 className="display-title max-w-[10ch]">Um hardware. Diferentes experiências.</h2>
          <p className="section-lead mt-7 max-w-xl">
            Cada equipamento recebe uma aplicação específica conforme o órgão, o setor ou o serviço, sem perder a base tecnológica comum da LPX.
          </p>
        </div>
        <div className="border-t border-zinc-300">
          {softwareExperiences.map((experience, index) => (
            <div key={experience} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-zinc-300 py-6 sm:grid-cols-[5rem_1fr] md:py-8">
              <span className="font-mono text-xs font-black text-lpx-700">{String(index + 1).padStart(2, "0")}</span>
              <strong className="text-[clamp(1.55rem,4vw,3rem)] leading-none tracking-[-0.035em]">{experience}</strong>
            </div>
          ))}
          <p className="pt-7 text-sm font-bold uppercase tracking-[.1em] text-zinc-500">
            Uma plataforma configurável, não cinco produtos isolados.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ManagementSection() {
  return (
    <section className="section-shell bg-lpx-950 text-white">
      <div className="section-wrap grid gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
        <div>
          <Eyebrow light>Gestão remota</Eyebrow>
          <h2 className="display-title max-w-[11ch]">O totem fica no atendimento. A gestão fica com sua equipe.</h2>
          <p className="section-lead mt-7 max-w-2xl text-white/65">
            O painel administrativo já previsto na solução centraliza os ajustes necessários para manter cada equipamento coerente com a rotina da instituição.
          </p>
        </div>
        <div className="grid content-start grid-cols-1 border-t border-white/18 sm:grid-cols-2">
          {managementFeatures.map((feature, index) => (
            <div key={feature} className="border-b border-white/18 py-6 sm:min-h-32 sm:px-5 sm:odd:border-r sm:first:pl-0">
              <span className="font-mono text-xs text-lpx-300">{String(index + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-xl font-black leading-tight md:text-2xl">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RotatingTotemVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const pauseAtStart = () => {
      video.pause();
      video.currentTime = 0;
    };

    const playVideo = () => {
      if (reducedMotion.matches) {
        pauseAtStart();
        return;
      }

      video.play().catch((error: DOMException) => {
        if (error.name !== "AbortError" && error.name !== "NotAllowedError") {
          console.warn("Não foi possível iniciar o vídeo 360° do totem.", error);
        }
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) playVideo();
        else video.pause();
      },
      { threshold: 0.35 },
    );

    const handleMotionPreference = () => {
      if (reducedMotion.matches) pauseAtStart();
      else if (video.getBoundingClientRect().top < window.innerHeight) playVideo();
    };

    observer.observe(video);
    reducedMotion.addEventListener("change", handleMotionPreference);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", handleMotionPreference);
      video.pause();
    };
  }, []);

  return (
    <figure className="min-w-0">
      <div className="overflow-hidden bg-[#e8e5df]">
        <video
          ref={videoRef}
          className="totem-spin-video aspect-video h-auto w-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src={totem360Webm} type="video/webm; codecs=vp9" />
          <source src={totem360Mp4} type="video/mp4" />
        </video>
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 border-b border-zinc-300 pb-4 text-sm font-bold text-zinc-600">
        <span>Novo totem LPX</span>
        <span className="font-mono text-xs uppercase tracking-[.1em]">Vista 360°</span>
      </figcaption>
    </figure>
  );
}

export function HardwareSection() {
  return (
    <section id="hardware" className="section-shell bg-[#f7f8f5]">
      <div className="section-wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
          <RotatingTotemVideo />
          <div>
            <Eyebrow>Hardware</Eyebrow>
            <h2 className="display-title max-w-[10ch]">Projetado para ocupar o espaço certo.</h2>
            <p className="section-lead mt-7 max-w-xl">
              Estrutura compacta e funcional, concebida para integrar tecnologia, operação e atendimento sem ocupar espaço desnecessário.
            </p>
            <div className="mt-9 border-y border-zinc-300 py-5 text-sm font-bold uppercase tracking-[.1em] text-zinc-600">
              Visualização completa do equipamento em 360 graus
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-zinc-300 pt-10 lg:mt-20 lg:grid-cols-[.72fr_1.28fr] lg:items-center lg:gap-14">
          <div>
            <p className="section-eyebrow text-lpx-700">Projeto técnico</p>
            <h3 className="max-w-[12ch] text-[clamp(2rem,4vw,4.5rem)] font-black leading-[.92] tracking-[-0.045em]">
              Dimensões para planejar a implantação.
            </h3>
            <p className="mt-5 max-w-md leading-7 text-zinc-600">
              Consulte as vistas frontal, lateral e traseira do novo modelo sem perder detalhes das medidas originais.
            </p>
          </div>
          <a
            href={dimensions1672Webp}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir imagem técnica do novo totem em tamanho completo"
            className="group block"
          >
            <picture className="block">
              <source
                srcSet={`${dimensions640Avif} 640w, ${dimensions1024Avif} 1024w, ${dimensions1672Avif} 1672w`}
                sizes="(max-width: 1023px) calc(100vw - 40px), 62vw"
                type="image/avif"
              />
              <source
                srcSet={`${dimensions640Webp} 640w, ${dimensions1024Webp} 1024w, ${dimensions1672Webp} 1672w`}
                sizes="(max-width: 1023px) calc(100vw - 40px), 62vw"
                type="image/webp"
              />
              <img
                src={dimensions640Webp}
                alt="Projeto técnico do novo totem LPX com vistas frontal, lateral e traseira e respectivas dimensões"
                width="1672"
                height="941"
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </picture>
            <span className="mt-4 inline-block border-b border-lpx-700 pb-1 text-sm font-extrabold text-lpx-700 group-hover:border-transparent">
              Ampliar imagem técnica
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  return (
    <section id="recursos" className="section-shell bg-white">
      <div className="section-wrap grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-24">
        <div>
          <Eyebrow>Recursos</Eyebrow>
          <h2 className="display-title max-w-[10ch]">Recursos para operar no mundo real.</h2>
        </div>
        <div className="border-t border-zinc-300">
          {operationalFeatures.map((feature, index) => (
            <article key={feature.title} className="grid gap-4 border-b border-zinc-300 py-7 md:grid-cols-[4rem_.85fr_1fr] md:gap-6 md:py-9">
              <span className="font-mono text-xs font-black text-lpx-700">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-2xl font-black leading-tight tracking-[-0.025em] md:text-3xl">{feature.title}</h3>
              <p className="max-w-lg text-base leading-7 text-zinc-600 md:text-lg md:leading-8">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AudienceSection() {
  return (
    <section className="section-shell bg-[#eef2ed]">
      <div className="section-wrap">
        <div className="grid gap-8 border-b border-zinc-300 pb-10 lg:grid-cols-[1.08fr_.92fr] lg:items-end">
          <div>
            <Eyebrow>Para quem é</Eyebrow>
            <h2 className="display-title max-w-[11ch]">Tecnologia para quem presta serviço ao cidadão.</h2>
          </div>
          <p className="section-lead max-w-2xl lg:justify-self-end">
            Uma plataforma pensada para instituições que precisam organizar serviços digitais em ambientes presenciais.
          </p>
        </div>
        <div className="mt-8 grid md:grid-cols-2">
          {audiences.map((audience, index) => (
            <div key={audience} className="grid grid-cols-[3rem_1fr] gap-3 border-b border-zinc-300 py-6 md:min-h-28 md:items-center md:px-6 md:odd:border-r md:odd:pl-0">
              <span className="font-mono text-xs font-black text-lpx-700">{String(index + 1).padStart(2, "0")}</span>
              <strong className="text-[clamp(1.45rem,3vw,2.7rem)] leading-none tracking-[-0.035em]">{audience}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DifferenceSection() {
  return (
    <section className="section-shell bg-white">
      <div className="section-wrap">
        <Eyebrow>Diferencial LPX</Eyebrow>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <h2 className="display-title max-w-[12ch]">Produto físico, software e gestão em uma única entrega.</h2>
          <p className="section-lead max-w-2xl">
            A LPX desenvolve a solução como um ecossistema: equipamento, interface, aplicações e gerenciamento são pensados para trabalhar juntos.
          </p>
        </div>
        <div className="mt-14 border-y-2 border-lpx-950 py-7 md:mt-20 md:py-10">
          <p className="difference-expression" aria-label="Hardware mais software mais gestão remota">
            <span>Hardware</span><b>+</b><span>Software</span><b>+</b><span>Gestão remota</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export function ImplementationSection() {
  return (
    <section className="section-shell bg-lpx-950 text-white">
      <div className="section-wrap">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Eyebrow light>Implantação</Eyebrow>
            <h2 className="display-title max-w-[10ch]">Da necessidade ao ponto de atendimento.</h2>
          </div>
          <p className="section-lead max-w-xl text-white/65 lg:justify-self-end">
            A solução nasce do fluxo real da instituição e evolui com a operação.
          </p>
        </div>
        <div className="mt-14 grid border-t border-white/18 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {implementationSteps.map((step) => (
            <article key={step.number} className="border-b border-white/18 py-7 md:px-6 md:odd:border-r md:first:pl-0 lg:min-h-72 lg:border-r lg:last:border-r-0">
              <span className="font-mono text-sm font-black text-lpx-300">{step.number}</span>
              <h3 className="mt-9 text-3xl font-black tracking-[-0.035em]">{step.title}</h3>
              <p className="mt-4 max-w-xs leading-7 text-white/62">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="contato" className="section-shell bg-lpx-600 text-white">
      <div className="section-wrap grid gap-10 lg:grid-cols-[1.12fr_.88fr] lg:items-end">
        <div>
          <Eyebrow light>Converse com a LPX</Eyebrow>
          <h2 className="display-title max-w-[11ch]">Leve uma plataforma de autoatendimento para sua instituição.</h2>
        </div>
        <div className="lg:justify-self-end">
          <p className="section-lead max-w-xl text-white/78">
            Apresente a necessidade do seu órgão e veja como hardware, software e gestão podem ser combinados em uma solução sob medida.
          </p>
          <a
            className="mt-8 inline-flex min-h-14 items-center rounded-md bg-white px-7 font-black text-lpx-950 transition hover:bg-lpx-100 focus-visible:outline-white"
            href={contactHref}
            target="_blank"
            rel="noreferrer"
          >
            Falar pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-lpx-950 px-5 py-8 text-white sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto flex max-w-[1540px] flex-col gap-5 border-t border-white/16 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-black">LPX Tech — Desenvolvimento e Inovação</p>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a className="text-white/62 transition hover:text-white" href={phoneHref}>
            (43) 9 9661-9529
          </a>
          <a className="text-white/62 transition hover:text-white" href={emailHref}>
            atendimento@lpxtech.com.br
          </a>
        </div>
      </div>
    </footer>
  );
}
