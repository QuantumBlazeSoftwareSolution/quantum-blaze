import { StoryNav } from "@/components/story/StoryNav";
import { StoryHero } from "@/components/story/StoryHero";
import { StoryProblem } from "@/components/story/StoryProblem";
import { StoryWork } from "@/components/story/StoryWork";
import { StoryVoice } from "@/components/story/StoryVoice";
import { StoryServices } from "@/components/story/StoryServices";
import { StoryProcess } from "@/components/story/StoryProcess";
import { StoryTeam } from "@/components/story/StoryTeam";
import { StoryContact } from "@/components/story/StoryContact";
import { StoryFooter } from "@/components/story/StoryFooter";
import { Snowfall } from "@/components/snowfall";

/**
 * 2027 story-led homepage:
 * dark hook → the problem → proof (work) → client voice → services
 * → process → people → contact.
 */
export default function Home() {
  return (
    <div className="story min-h-screen">
      <Snowfall />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:px-4 focus:py-2"
        style={{ background: "var(--s-accent)", color: "var(--s-accent-ink)" }}
      >
        Skip to content
      </a>
      <StoryNav />
      <main id="main">
        <StoryHero />
        <StoryProblem />
        <StoryWork />
        <StoryVoice />
        <StoryServices />
        <StoryProcess />
        <StoryTeam />
        <StoryContact />
      </main>
      <StoryFooter />
    </div>
  );
}
