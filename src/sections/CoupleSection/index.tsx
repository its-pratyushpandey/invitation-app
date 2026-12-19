import { weddingData } from "@/data/weddingData";
import { CoupleCard } from "@/sections/CoupleSection/components/CoupleCard";

export const CoupleSection = () => (
  <section id="couple" className="im-couple-profile" aria-labelledby="couple-heading">
    <div className="im-couple-profile__inner">
      {/* Corner blush floral sprays & swaying antique bells */}
      <img src="/assets/blush-floral-corner.jpg" alt="" className="im-couple-corner im-couple-corner--tl" aria-hidden="true" />
      <img src="/assets/blush-floral-corner.jpg" alt="" className="im-couple-corner im-couple-corner--tr" aria-hidden="true" />
      <img src="/assets/blush-floral-corner.jpg" alt="" className="im-couple-corner im-couple-corner--bl" aria-hidden="true" />
      <img src="/assets/blush-floral-corner.jpg" alt="" className="im-couple-corner im-couple-corner--br" aria-hidden="true" />
      <img src="/assets/hanging-bell.jpg" alt="" className="im-couple-bell im-couple-bell--left" aria-hidden="true" />
      <img src="/assets/hanging-bell.jpg" alt="" className="im-couple-bell im-couple-bell--right" aria-hidden="true" />

      <header className="im-section-heading">
        <p className="im-eyebrow gold-shimmer-text">Getting to Know Us</p>
        <h2 id="couple-heading" className="im-title">Meet The Couple</h2>
        <div className="im-title-rule" aria-hidden="true" />
        <p className="im-subtitle">Two hearts, one beautiful journey together.</p>
      </header>

      <div className="im-couple-profile__grid">
        <CoupleCard
          variant="bride"
          imageUrl={weddingData.brideImage}
          imageAlt={`Portrait of ${weddingData.bride}`}
          role="The Bride"
          name={weddingData.bride}
          parentDescription={weddingData.brideParent}
        />

        <div className="im-couple-connector" aria-hidden="true">
          <span className="im-couple-connector-line" />
          <span className="im-couple-connector-lotus">❀</span>
          <span className="im-couple-connector-line" />
        </div>

        <CoupleCard
          variant="groom"
          imageUrl={weddingData.groomImage}
          imageAlt={`Portrait of ${weddingData.groom}`}
          role="The Groom"
          name={weddingData.groom}
          parentDescription={weddingData.groomParent}
        />
      </div>

      <p className="im-couple-quote">{weddingData.coupleQuote}</p>
    </div>

    <div className="im-toran-strip im-toran-drape" aria-hidden="true" />
  </section>
);
