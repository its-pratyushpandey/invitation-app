import { weddingData } from "@/data/weddingData";

export const ClosingQuote = () => (
  <section id="closing" className="im-wedding-quote" aria-label="Closing blessing quote">
    <p className="gold-shimmer-light">{weddingData.closingQuote}</p>
    <div className="im-wedding-quote__rule" aria-hidden="true" />
  </section>
);
