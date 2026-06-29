"use client";

import { Deck, useDeck } from "@/components/deck/deck-context";
import { DeckChrome } from "@/components/deck/deck-chrome";
import { Slide01Cover } from "@/components/slides/slide-01-cover";
import { SlideAboutMe } from "@/components/slides/slide-about-me";
import { SlideExperience } from "@/components/slides/slide-experience";
import { Slide03WhyMe } from "@/components/slides/slide-03-why-me";
import { Slide04WorkflowOverview } from "@/components/slides/slide-04-workflow-overview";
import { Slide05PreProduction } from "@/components/slides/slide-05-pre-production";
import { Slide06Generation } from "@/components/slides/slide-06-generation";
import { Slide07PostProduction } from "@/components/slides/slide-07-post-production";
import { Slide08ToolStack } from "@/components/slides/slide-08-tool-stack";
import { SlideAnviIntro } from "@/components/slides/slide-anvi-intro";
import { Slide10AnviCase } from "@/components/slides/slide-10-anvi-case";
import { SlideRadhiIntro } from "@/components/slides/slide-radhi-intro";
import { Slide12RadhiCase } from "@/components/slides/slide-12-radhi-case";
import { Slide13InteractiveStorytelling } from "@/components/slides/slide-13-interactive-storytelling";
import { Slide14PlatformFit } from "@/components/slides/slide-14-platform-fit";
import { Slide13WhyCandyAI } from "@/components/slides/slide-13-why-candy";
import { SlideClose } from "@/components/slides/slide-close";

const slides = [
  Slide01Cover,            // 1. Cover
  SlideAboutMe,            // 2. About Preyan Mehta
  SlideExperience,         // 3. Track record / metrics / roles
  Slide03WhyMe,            // 4. Role requirements vs. my alignment
  Slide04WorkflowOverview, // 5. 10-step pipeline overview
  Slide05PreProduction,    // 6. Steps 1-3
  Slide06Generation,       // 7. Steps 4-7
  Slide07PostProduction,   // 8. Steps 8-10
  Slide08ToolStack,        // 9. Tools
  SlideAnviIntro,          // 10. Anvi intro (with embedded YouTube)
  Slide10AnviCase,         // 11. Anvi case study
  SlideRadhiIntro,         // 12. Radhi intro (with embedded Instagram)
  Slide12RadhiCase,        // 13. Radhi case study
  Slide13InteractiveStorytelling, // 14. Interactive / non-linear storytelling
  Slide14PlatformFit,      // 15. Unreal / product feature contribution
  Slide13WhyCandyAI,       // 16. Why CandyAI fit
  SlideClose,              // 17. Closing with real contact
];

function CurrentSlide() {
  const { current, isAnimating } = useDeck();
  const SlideComponent = slides[current];

  return (
    <div
      key={current}
      className={`w-full h-full ${isAnimating ? "slide-enter" : ""}`}
    >
      <SlideComponent />
    </div>
  );
}

export default function Home() {
  return (
    <Deck total={slides.length}>
      <main className="relative w-full h-screen overflow-hidden bg-[#050505]">
        {/* Film grain overlay */}
        <div className="film-grain" />
        {/* Subtle red ambient glow */}
        <div
          className="fixed inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(circle at 20% 30%, rgba(225,29,42,0.06) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(139,10,20,0.05) 0%, transparent 50%)",
          }}
        />
        <CurrentSlide />
        <DeckChrome />
      </main>
    </Deck>
  );
}
