
import { Header } from '@/components/layout/header';
import { PlantGroups } from '@/components/sections/plant-groups';
// import { EvolutionTimeline } from '@/components/sections/evolution-timeline'; // Removed import
import { CuriositiesPlantOfTheDay } from '@/components/sections/curiosities-plant-of-the-day';
import { InteractiveGames } from '@/components/sections/interactive-games';
import { EducationalChatbot } from '@/components/sections/educational-chatbot';
import { MainNavbar } from '@/components/layout/main-navbar';
import { Footer } from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <MainNavbar />
      <main className="flex-grow">
        <Header />
        <PlantGroups />
        {/* <EvolutionTimeline /> Removed usage */}
        <CuriositiesPlantOfTheDay />
        <InteractiveGames />
        <EducationalChatbot />
      </main>
      <Footer />
    </div>
  );
}
