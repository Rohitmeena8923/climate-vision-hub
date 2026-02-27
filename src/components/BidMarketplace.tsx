import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

const bids = [
  {
    id: "BID-2026-0412",
    title: "Dairy Tech Audit — Maharashtra",
    category: "ADVISORY",
    experts: 7,
    progress: 68,
    deadline: "2026-03-15",
  },
  {
    id: "BID-2026-0398",
    title: "Carbon Credit Verification — Tamil Nadu",
    category: "FINANCE",
    experts: 12,
    progress: 85,
    deadline: "2026-03-08",
  },
  {
    id: "BID-2026-0421",
    title: "Drone Survey — Punjab Wheat Belt",
    category: "TECHNOLOGY",
    experts: 4,
    progress: 32,
    deadline: "2026-03-22",
  },
  {
    id: "BID-2026-0435",
    title: "Soil Health Mapping — Andhra Pradesh",
    category: "COMMUNITY",
    experts: 9,
    progress: 54,
    deadline: "2026-03-18",
  },
];

const BidMarketplace = () => {
  return (
    <section className="section-padding" id="marketplace">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-mono text-sm uppercase mb-3">Expert Marketplace</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Live Advisory Challenges
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Active consultancy bids from enterprises and institutions seeking domain-specific expertise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {bids.map((bid, i) => (
            <motion.div
              key={bid.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] text-secondary uppercase tracking-[0.15em]">
                  {bid.category}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {bid.id}
                </span>
              </div>

              <h4 className="font-semibold text-primary mb-4">{bid.title}</h4>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{bid.experts} experts bidding</span>
                  <span className="font-mono">{bid.progress}%</span>
                </div>
                <Progress value={bid.progress} className="h-1.5" />
                <p className="text-xs text-muted-foreground font-mono">
                  Deadline: {bid.deadline}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BidMarketplace;
