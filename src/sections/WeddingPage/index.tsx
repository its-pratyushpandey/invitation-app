import { useEffect, useRef, useState } from "react";
import { Hero } from "@/sections/Hero";
import { Invitation } from "@/sections/Invitation";
import { WeddingMarquee } from "@/sections/WeddingMarquee";
import { CoupleSection } from "@/sections/CoupleSection";
import { SaveTheDate } from "@/sections/SaveTheDate";
import { Gallery } from "@/sections/Gallery";
import { WeddingRituals } from "@/sections/WeddingRituals";
import { RsvpSection } from "@/sections/RsvpSection";
import { ClosingQuote } from "@/sections/ClosingQuote";
import { Footer } from "@/sections/Footer";
import { AudioPlayer } from "@/sections/WeddingPage/components/AudioPlayer";
import { FallingDecorations } from "@/sections/WeddingPage/components/FallingDecorations";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { MobileQuickNav } from "@/components/MobileQuickNav";
import { weddingData } from "@/data/weddingData";

export const WeddingPage = () => {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!opened) {
      document.body.classList.add("is-scroll-locked");
    } else {
      document.body.classList.remove("is-scroll-locked");
    }
    return () => {
      document.body.classList.remove("is-scroll-locked");
    };
  }, [opened]);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    const audio = audioRef.current;
    if (audio && weddingData.musicAsset) {
      audio.volume = 0.55;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      audio.volume = 0.55;
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <main className="invitation-website-main">
      <audio
        ref={audioRef}
        src={weddingData.musicAsset}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        hidden
      />

      <ScrollProgressBar />

      <Hero opened={opened} onOpen={handleOpen} />

      <Invitation />
      <WeddingMarquee />
      <CoupleSection />
      <SaveTheDate />
      <Gallery />
      <WeddingRituals />
      <RsvpSection />
      <WeddingMarquee />
      <ClosingQuote />
      <Footer />

      {opened && <FallingDecorations />}
      <MobileQuickNav visible={opened} />
      <AudioPlayer playing={playing} onToggle={toggleMusic} />
    </main>
  );
};
