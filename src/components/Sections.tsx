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
  softwareExperiences,
  workflow,
} from "../content";

const contactHref =
  "https://wa.me/5543996619529?text=Ol%C3%A1%2C%20gostaria%20de%20conhecer%20a%20solu%C3%A7%C3%A3o%20de%20totens%20da%20LPX.";
const phoneHref = "tel:+5543996619529";

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`section-eyebrow ${light ? "text-lpx-300" : "text-lpx-700"}`}>{children}</p>;
}

export function RealProjectsSection() {
  return (
    <section id="projetos" className="projects-section section-shell bg-lpx-950 text-white">
      <div className="section-wrap">
        <div className="grid gap-7 border-b border-white/18 pb-9 lg:grid-cols-[1.05fr_.95fr] lg:items-end lg:gap-14">
          <div>
            <Eyebrow light>Projeto em operação</Eyebrow>
            <h2 className="display-title max-w-[15ch]">Tecnologia aplicada ao atendimento real.</h2>
          </div>
          <p className="section-lead max-w-2xl text-white/78 lg:justify-self-end">
            A plataforma assume diferentes funções conforme o setor, mantendo uma base tecnológica comum e uma experiência adaptada ao serviço oferecido.
          </p>
        </div>

        <article className="grid gap-8 pt-9 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14">
          <figure className="aspect-[3/4] w-full max-w-[420px] overflow-hidden bg-black">
            <picture className="block h-full">
              <source srcSet={`${sala480Avif} 480w, ${sala768Avif} 768w, ${sala1200Avif} 1200w`} sizes="(max-width: 1023px) calc(100vw - 40px), 420px" type="image/avif" />
              <source srcSet={`${sala480Webp} 480w, ${sala768Webp} 768w, ${sala1200Webp} 1200w`} sizes="(max-width: 1023px) calc(100vw - 40px), 420px" type="image/webp" />
              <img src={sala480Webp} alt="Totem da Sala do Empreendedor instalado em ambiente de atendimento público em Jacarezinho, Paraná" width="1200" height="1600" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </picture>
          </figure>

          <div className="flex flex-col border-t border-white/18 pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <span className="font-mono text-xs font-black uppercase tracking-[.12em] text-lpx-300">Caso 01 / Em operação</span>
            <h3 className="mt-3 text-[clamp(2rem,3.8vw,3.9rem)] font-black leading-[.96] tracking-[-0.04em]">Sala do Empreendedor</h3>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/78 md:text-lg md:leading-8">Acesso simplificado a serviços, orientações e ferramentas voltadas ao empreendedor.</p>
            <dl className="mt-8 grid border-t border-white/18 sm:grid-cols-3 lg:mt-auto">
              {[["Base", "Equipamento LPX"], ["Experiência", "Software personalizado"], ["Operação", "Atendimento presencial"]].map(([term, detail]) => (
                <div key={term} className="border-b border-white/18 py-5 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0">
                  <dt className="text-xs font-black uppercase tracking-[.12em] text-lpx-300">{term}</dt>
                  <dd className="mt-2 font-bold text-white/82">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}

export function PlatformSection() {
  return (
    <section id="solucao" className="section-shell bg-white">
      <div className="section-wrap">
        <div className="grid gap-7 border-b border-zinc-300 pb-9 lg:grid-cols-[1.08fr_.92fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Solução completa</Eyebrow>
            <h2 className="display-title max-w-[13ch]">Não é só um totem. É uma plataforma de atendimento.</h2>
          </div>
          <p className="section-lead max-w-2xl lg:justify-self-end">Consultas, orientações e acessos simples deixam de depender exclusivamente do balcão. Uma única entrega combina equipamento, experiência para o cidadão e operação digital.</p>
        </div>

        <div className="grid border-b border-zinc-300 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.number} className="border-b border-zinc-300 py-7 last:border-b-0 lg:border-b-0 lg:border-r lg:px-7 lg:py-9 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
              <span className="font-mono text-xs font-black uppercase tracking-[.1em] text-lpx-700">{pillar.number}</span>
              <h3 className="mt-5 text-[clamp(1.55rem,2.5vw,2.35rem)] font-black leading-[1.05] tracking-[-0.035em]">{pillar.title}</h3>
              <p className="mt-4 max-w-md leading-7 text-zinc-600">{pillar.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-[auto_1fr] md:items-center md:gap-10">
          <p className="section-eyebrow mb-0 text-lpx-700">Diferencial LPX</p>
          <p className="difference-expression" aria-label="Hardware mais software mais gestão remota"><span>Hardware</span><b>+</b><span>Software</span><b>+</b><span>Gestão remota</span></p>
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  return (
    <section id="como-funciona" className="section-shell bg-[#edf2fb]">
      <div className="section-wrap">
        <div className="grid gap-7 lg:grid-cols-[1.08fr_.92fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Como funciona</Eyebrow>
            <h2 className="display-title max-w-[13ch]">Do balcão para a autonomia do cidadão.</h2>
          </div>
          <div>
            <p className="section-lead max-w-2xl">A plataforma reúne serviços, orienta a jornada e encaminha somente o que realmente exige apoio humano.</p>
            <p className="mt-4 border-l-2 border-lpx-600 pl-5 font-extrabold leading-7 text-zinc-900">O objetivo não é substituir o servidor público, mas retirar do balcão etapas simples e repetitivas.</p>
          </div>
        </div>

        <div className="mt-10 grid border-y border-zinc-300 lg:grid-cols-3">
          {workflow.map((step) => (
            <article key={step.number} className="border-b border-zinc-300 py-7 last:border-b-0 lg:border-b-0 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
              <span className="font-mono text-xs font-black text-lpx-700">{step.number}</span>
              <h3 className="mt-4 text-2xl font-black leading-tight tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 max-w-md leading-7 text-zinc-600">{step.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid border-y border-zinc-300 lg:grid-cols-2">
          <article className="py-7 lg:border-r lg:border-zinc-300 lg:pr-10">
            <Eyebrow>Software personalizável</Eyebrow>
            <h3 className="text-[clamp(1.8rem,3vw,3.25rem)] font-black leading-[1.02] tracking-[-0.04em]">Um equipamento, diferentes experiências.</h3>
            <p className="mt-4 max-w-xl leading-7 text-zinc-600">Aplicações específicas para cada órgão, setor ou serviço, mantendo uma base tecnológica comum.</p>
            <ol className="mt-6 border-t border-zinc-300">
              {softwareExperiences.map((item, index) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-zinc-300 py-3.5">
                  <span className="font-mono text-xs font-black text-lpx-700">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="leading-6">{item}</strong>
                </li>
              ))}
            </ol>
          </article>
          <article className="border-t border-zinc-300 py-7 lg:border-t-0 lg:pl-10">
            <Eyebrow>Gestão remota</Eyebrow>
            <h3 className="text-[clamp(1.8rem,3vw,3.25rem)] font-black leading-[1.02] tracking-[-0.04em]">O controle permanece com sua equipe.</h3>
            <p className="mt-4 max-w-xl leading-7 text-zinc-600">Ajustes e atualizações são centralizados para acompanhar a rotina da instituição.</p>
            <ol className="mt-6 border-t border-zinc-300">
              {managementFeatures.map((item, index) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-zinc-300 py-3.5">
                  <span className="font-mono text-xs font-black text-lpx-700">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="leading-6">{item}</strong>
                </li>
              ))}
            </ol>
          </article>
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
    const pauseAtStart = () => { video.pause(); video.currentTime = 0; };
    const playVideo = () => {
      if (reducedMotion.matches) return pauseAtStart();
      video.play().catch((error: DOMException) => {
        if (error.name !== "AbortError" && error.name !== "NotAllowedError") console.warn("Não foi possível iniciar o vídeo 360° do totem.", error);
      });
    };
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? playVideo() : video.pause(), { threshold: 0.35 });
    const handleMotionPreference = () => reducedMotion.matches ? pauseAtStart() : playVideo();
    observer.observe(video);
    reducedMotion.addEventListener("change", handleMotionPreference);
    return () => { observer.disconnect(); reducedMotion.removeEventListener("change", handleMotionPreference); video.pause(); };
  }, []);

  return (
    <figure className="min-w-0">
      <div className="overflow-hidden bg-[#e8e5df]">
        <video ref={videoRef} className="totem-spin-video aspect-video h-auto w-full object-cover" muted loop playsInline preload="metadata" aria-hidden="true">
          <source src={totem360Webm} type="video/webm; codecs=vp9" /><source src={totem360Mp4} type="video/mp4" />
        </video>
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-4 border-b border-zinc-300 pb-4 text-sm font-bold text-zinc-600"><span>Novo totem LPX</span><span className="font-mono text-xs uppercase tracking-[.1em]">Vista 360°</span></figcaption>
    </figure>
  );
}

function BlueprintViewer() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" onClick={open} aria-label="Ampliar imagem técnica do novo totem" className="group block w-full cursor-zoom-in text-left">
        <picture className="block">
          <source srcSet={`${dimensions640Avif} 640w, ${dimensions1024Avif} 1024w, ${dimensions1672Avif} 1672w`} sizes="(max-width: 1023px) calc(100vw - 40px), 62vw" type="image/avif" />
          <source srcSet={`${dimensions640Webp} 640w, ${dimensions1024Webp} 1024w, ${dimensions1672Webp} 1672w`} sizes="(max-width: 1023px) calc(100vw - 40px), 62vw" type="image/webp" />
          <img src={dimensions640Webp} alt="Projeto técnico do novo totem LPX com vistas frontal, lateral e traseira e respectivas dimensões" width="1672" height="941" loading="lazy" decoding="async" className="h-auto w-full object-contain" />
        </picture>
        <span className="mt-4 inline-block border-b border-lpx-700 pb-1 text-sm font-extrabold text-lpx-700 group-hover:border-transparent">Ampliar imagem técnica</span>
      </button>
      <dialog
        ref={dialogRef}
        className="blueprint-dialog"
        aria-label="Projeto técnico do novo totem LPX"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <div className="relative">
          <button type="button" onClick={close} className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-lpx-950 text-2xl leading-none text-white hover:bg-lpx-700" aria-label="Fechar imagem ampliada">×</button>
          <picture className="block">
            <source srcSet={dimensions1672Avif} type="image/avif" />
            <img src={dimensions1672Webp} alt="Projeto técnico do novo totem LPX com vistas frontal, lateral e traseira e respectivas dimensões" width="1672" height="941" loading="lazy" decoding="async" className="h-auto max-h-[94vh] w-full object-contain" />
          </picture>
        </div>
      </dialog>
    </>
  );
}

export function HardwareSection() {
  return (
    <section id="hardware" className="section-shell bg-[#f6f8fc]">
      <div className="section-wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <RotatingTotemVideo />
          <div>
            <Eyebrow>Hardware</Eyebrow>
            <h2 className="display-title max-w-[12ch]">Projetado para ocupar o espaço certo.</h2>
            <p className="section-lead mt-5 max-w-xl">Estrutura compacta e funcional, concebida para integrar tecnologia, operação e atendimento sem ocupar espaço desnecessário.</p>
          </div>
        </div>

        <div className="mt-11 grid gap-8 border-t border-zinc-300 pt-9 lg:grid-cols-[.68fr_1.32fr] lg:items-center lg:gap-12">
          <div>
            <Eyebrow>Projeto técnico</Eyebrow>
            <h3 className="max-w-[14ch] text-[clamp(1.8rem,3vw,3.3rem)] font-black leading-[.98] tracking-[-0.04em]">Dimensões para planejar a implantação.</h3>
            <p className="mt-4 max-w-md leading-7 text-zinc-600">Consulte as vistas frontal, lateral e traseira sem perder os detalhes das medidas originais.</p>
          </div>
          <BlueprintViewer />
        </div>

        <div id="recursos" className="mt-11 scroll-mt-24 border-t border-zinc-300 pt-9">
          <div className="grid gap-6 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
            <div><Eyebrow>Recursos</Eyebrow><h3 className="max-w-[14ch] text-[clamp(1.8rem,3vw,3.3rem)] font-black leading-[.98] tracking-[-0.04em]">Preparado para a operação real.</h3></div>
            <div className="grid sm:grid-cols-2">
              {operationalFeatures.map((feature) => (
                <article key={feature.title} className="border-b border-zinc-300 py-5 sm:px-5 sm:odd:border-r">
                  <h4 className="text-lg font-black tracking-[-0.02em]">{feature.title}</h4><p className="mt-2 leading-7 text-zinc-600">{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AudienceSection() {
  return (
    <section className="section-shell bg-white">
      <div className="section-wrap">
        <div className="grid gap-7 lg:grid-cols-[1.02fr_.98fr] lg:items-end lg:gap-16">
          <div><Eyebrow>Para quem é</Eyebrow><h2 className="display-title max-w-[14ch]">Tecnologia para quem presta serviço ao cidadão.</h2></div>
          <p className="section-lead max-w-2xl lg:justify-self-end">Uma plataforma para instituições que precisam organizar serviços digitais em ambientes presenciais.</p>
        </div>
        <ol className="mt-9 grid border-y border-zinc-300 md:grid-cols-2 lg:grid-cols-4">
          {audiences.map((item, index) => (
            <li key={item} className="grid min-h-28 grid-cols-[2.5rem_1fr] content-start gap-3 border-b border-zinc-300 py-6 md:px-5 md:odd:border-r md:first:pl-0 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:last:pr-0">
              <span className="font-mono text-xs font-black text-lpx-700">{String(index + 1).padStart(2, "0")}</span>
              <strong className="text-lg leading-6 tracking-[-0.02em]">{item}</strong>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <div className="grid gap-5 md:grid-cols-[.75fr_1.25fr] md:items-end">
            <div><Eyebrow>Implantação</Eyebrow><h3 className="max-w-[15ch] text-[clamp(1.8rem,3vw,3.3rem)] font-black leading-[.98] tracking-[-0.04em]">Da necessidade ao ponto de atendimento.</h3></div>
            <p className="max-w-xl leading-7 text-zinc-600 md:justify-self-end">A solução nasce do fluxo real da instituição e evolui com a operação.</p>
          </div>
          <div className="mt-7 grid border-t border-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
            {implementationSteps.map((step) => (
              <article key={step.number} className="border-b border-zinc-300 py-6 sm:px-5 sm:odd:border-r sm:first:pl-0 lg:border-r lg:last:border-r-0">
                <span className="font-mono text-xs font-black text-lpx-700">{step.number}</span><h4 className="mt-4 text-xl font-black tracking-[-0.025em]">{step.title}</h4><p className="mt-3 max-w-xs leading-7 text-zinc-600">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contato" className="bg-lpx-950 px-5 py-12 text-white sm:px-8 md:px-12 md:py-16 lg:px-16">
      <div className="mx-auto max-w-[1540px]">
        <div className="grid gap-8 lg:grid-cols-[1.08fr_.92fr] lg:items-end lg:gap-16">
          <div><Eyebrow light>Converse com a LPX</Eyebrow><h2 className="max-w-[14ch] text-balance text-[clamp(2.15rem,4.4vw,4.75rem)] font-black leading-[.96] tracking-[-0.045em]">Leve o autoatendimento para sua instituição.</h2></div>
          <div className="lg:justify-self-end">
            <p className="max-w-xl text-base leading-7 text-white/80 md:text-lg md:leading-8">Apresente a necessidade do seu órgão e veja como equipamento, software e gestão podem trabalhar juntos.</p>
            <a className="mt-6 inline-flex min-h-13 items-center rounded-md bg-white px-6 font-black text-lpx-950 transition hover:bg-lpx-100 focus-visible:outline-white" href={contactHref} target="_blank" rel="noreferrer">Falar pelo WhatsApp</a>
          </div>
        </div>
        <div className="mt-12 grid gap-6 border-t border-white/16 pt-7 sm:grid-cols-[1fr_auto] sm:items-end">
          <div><img src="/brand/lpx-logo-white.png" alt="LPX Tech" width="440" height="212" loading="lazy" className="h-12 w-auto" /><p className="mt-4 max-w-lg text-sm leading-6 text-white/75">Totens, software personalizado e gestão remota para serviços públicos.</p></div>
          <address className="flex flex-col gap-2 text-sm not-italic sm:items-end"><a className="text-white/80 transition hover:text-white" href={phoneHref}>(43) 9 9661-9529</a><a className="text-white/80 transition hover:text-white" href="https://lpxtech.com.br/cartao">Cartão digital</a></address>
        </div>
      </div>
    </footer>
  );
}
