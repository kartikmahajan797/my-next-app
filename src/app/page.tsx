
import Navbar from "./components/navbar";
import HeroSection from "./components/heroSection";
import WorkSection from "./components/workSection";
import ProgramsSection from "./components/programsSection";
import VisionSection from "./components/visionSection";
import MentorSection from "./components/mentorSection";
export default function Home() {
  return (
    <>
      
      <Navbar />
      <HeroSection />
            <VisionSection/>

      <WorkSection />
      <ProgramsSection/>
      <MentorSection/>
      </>
  );
}
