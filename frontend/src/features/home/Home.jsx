
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import FeaturedProjects from "./components/FeaturedProjects";
import SkillsPreview from "./components/SkillsPreview";
import ExperiencePreview from "./components/ExperiencePreview";
import ContactCTA from "./components/ContactCTA";

function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedProjects />
      <SkillsPreview />
      <ExperiencePreview />
      <ContactCTA />
    </>
  );
}

export default Home;
