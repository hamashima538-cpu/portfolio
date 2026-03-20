import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { LearningLog } from "@/components/sections/LearningLog";
import { FutureServices } from "@/components/sections/FutureServices";
import { ProfileSection } from "@/components/sections/ProfileSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <LearningLog />
        <FutureServices />
        <ProfileSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
