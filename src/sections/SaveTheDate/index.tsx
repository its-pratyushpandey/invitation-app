import { Countdown } from "@/sections/SaveTheDate/components/Countdown";
import { ScratchCard } from "@/sections/SaveTheDate/components/ScratchCard";

export const SaveTheDate = () => (
  <section id="save-the-date" className="im-gold-scratch" aria-labelledby="save-the-date-heading">
    <div className="im-gold-scratch__inner">
      <header className="im-section-heading">
        <p className="im-eyebrow gold-shimmer-text">A Little Surprise</p>
        <h2 id="save-the-date-heading" className="im-title">Save The Date</h2>
        <div className="im-title-rule" aria-hidden="true" />
        <p className="im-subtitle">
          Scratch the golden card below to uncover the day our forever begins.
        </p>
      </header>

      <ScratchCard />
      <Countdown />
    </div>
  </section>
);
