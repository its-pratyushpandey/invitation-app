import { motion } from "framer-motion";
import { weddingData } from "@/data/weddingData";
import { GaneshaEmblem } from "@/components/GaneshaEmblem";

export const Invitation = () => (
  <section id="invitation" className="im-wording" aria-label="Wedding Invitation">
    <div className="im-toran-strip im-toran-marigold" aria-hidden="true" />

    <div className="im-wording__wrap">
      <motion.div
        className="im-wording__plaque"
        initial={{ opacity: 0, y: 38, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, amount: 0.08 }}
      >
        <img
          src="/assets/invitation-frame.jpg"
          alt=""
          className="im-wording__frame-img"
          aria-hidden="true"
        />

        <motion.div
          className="im-wording__inner"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.08 }}
        >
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
        </motion.div>
      </motion.div>
    </div>
  </section>
);
