import { motion } from "framer-motion";

const partners = [
  "ICFRE", "ICICI Foundation", "NABARD", "ICAR", "FAO India", "World Bank"
];

const TrustBar = () => {
  return (
    <section className="py-14 border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-center text-xs font-mono text-muted-foreground uppercase tracking-[0.2em] mb-8">
            Strategic Partners & Collaborators
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {partners.map((name) => (
              <span
                key={name}
                className="text-sm md:text-base font-semibold text-muted-foreground/60 hover:text-primary transition-colors duration-300 tracking-wide"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBar;
