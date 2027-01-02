import { useEffect } from "react";
import Background from "./components/Background";
import Header from "./components/Header";
import RemoteControl from "./components/RemoteControl";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import About from "./components/About";
import Contact from "./components/Contact";
import ProjectModal from "./components/ProjectModal";
import Toast from "./components/Toast";
import { profile } from "./data/profile";
import { PROJECTS, CATEGORIES } from "./data/projects";
import { SKILL_GROUPS } from "./data/skills";
import { JOURNEY_ITEMS } from "./data/journey";
import { AIRDROP_FACTS } from "./data/airdropFacts";
import { BANNER_MESSAGES, SKY_WORDS } from "./data/messages";
import { startEngine } from "./engine";

export default function App() {
  useEffect(() => {
    startEngine({
      PROFILE: profile,
      PILOT_PHOTO_URL: profile.photo,
      PROJECTS, CATEGORIES, SKILL_GROUPS, JOURNEY_ITEMS,
      AIRDROP_FACTS, BANNER_MESSAGES, SKY_WORDS,
    });
  }, []);

  return (
    <>
      <Background />
      <Header />
      <RemoteControl />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Skills />
        <Journey />
        <About />
        <Contact />
      </main>
      <ProjectModal />
      <Toast />
    </>
  );
}
