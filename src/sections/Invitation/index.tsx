import { motion } from "framer-motion";
import { weddingData } from "@/data/weddingData";
import { GaneshaEmblem } from "@/components/GaneshaEmblem";

export const Invitation = () => (
  <section id="invitation" className="im-wording" aria-label="Wedding Invitation">
    <div className="im-toran-strip im-toran-marigold" aria-hidden="true" />

    <div className="im-wording__wrap">
      <motion.div
        className="im-wording__plaque"
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.08 }}
      >
        <img
          src="/assets/invitation-frame.jpg"
          alt=""
          className="im-wording__frame-img"
          aria-hidden="true"
        />

        <div className="im-wording__inner">
          <GaneshaEmblem className="im-wording__ganesha" />
          <p className="im-wording__shloka">{weddingData.blessing}</p>
          <p className="im-wording__host">{weddingData.hosts}</p>
          <p className="im-wording__request">{weddingData.invitation}</p>
          <h2 className="im-wording__names">
            <strong>{weddingData.bride}</strong>
            <span className="im-wording__connector">and</span>
            <strong>{weddingData.groom}</strong>
          </h2>
          <p className="im-wording__prefix">{weddingData.groomParentPrefix}</p>
          <p className="im-wording__family">{weddingData.familyName}</p>
          <p className="im-wording__date-note">{weddingData.dateLabel}</p>
        </div>
      </motion.div>
    </div>
  </section>
);
