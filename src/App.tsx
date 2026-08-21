import Hero from "./components/Hero";
import {
  AudienceSection,
  DifferenceSection,
  FeaturesSection,
  FinalCta,
  Footer,
  HardwareSection,
  ImplementationSection,
  ManagementSection,
  PlatformSection,
  ProblemSection,
  RealProjectsSection,
  SoftwareSection,
  WorkflowSection,
} from "./components/Sections";

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <ProblemSection />
        <PlatformSection />
        <RealProjectsSection />
        <WorkflowSection />
        <SoftwareSection />
        <ManagementSection />
        <HardwareSection />
        <FeaturesSection />
        <AudienceSection />
        <DifferenceSection />
        <ImplementationSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
