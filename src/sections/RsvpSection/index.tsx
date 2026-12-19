import { RsvpForm } from "@/sections/RsvpSection/components/RsvpForm";
import { VenueMap } from "@/sections/RsvpSection/components/VenueMap";

export const RsvpSection = () => (
  <section id="rsvp" className="im-guest-rsvp" aria-labelledby="rsvp-heading">
    <header className="im-section-heading">
      <p className="im-eyebrow gold-shimmer-text">Kindly Respond</p>
      <h2 id="rsvp-heading" className="im-title">Will You Be Joining Us?</h2>
      <div className="im-title-rule" aria-hidden="true" />
      <p className="im-subtitle">
        We would love to know if you&apos;ll be celebrating with us.
      </p>
    </header>

    <div className="im-rsvp-stage">
      <div className="im-rsvp-banner">
        <img
          src="/assets/mandap-banner.jpg"
          alt="Pastel floral wedding mandap adorned with silk drapes and chandeliers"
          loading="lazy"
        />
      </div>

      <div className="im-rsvp-grid">
        <div className="im-rsvp-card">
          <RsvpForm />
        </div>
        <VenueMap />
      </div>
    </div>
  </section>
);
