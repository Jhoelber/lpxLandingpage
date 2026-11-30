import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Hero from "./components/Hero";
import {
  AudienceSection,
  Footer,
  HardwareSection,
  PlatformSection,
  RealProjectsSection,
  WorkflowSection,
} from "./components/Sections";

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <RealProjectsSection />
        <PlatformSection />
        <WorkflowSection />
        <HardwareSection />
        <AudienceSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
