import { motion } from "framer-motion";
import { Shield, MapPin, Users, Cpu, Landmark } from "lucide-react";

const verticals = [
  {
    icon: Shield,
    title: "Expert Advisory Hub",
    description: "Access vetted agricultural consultants through our competitive bidding marketplace. Regulatory compliance, audits, and strategic advisory.",
    tag: "ADVISORY",
  },
  {
    icon: MapPin,
    title: "Climate & Disaster Resilience",
    description: "Satellite-integrated risk mapping, real-time weather alerts, and disaster preparedness frameworks for vulnerable regions.",
    tag: "RESILIENCE",
  },
  {
    icon: Users,
    title: "Farmer Data Groups",
    description: "Community-driven data cooperatives enabling collective intelligence on soil health, crop patterns, and yield optimization.",
    tag: "COMMUNITY",
  },
  {
    icon: Cpu,
    title: "Agri-Tech Implementation",
    description: "Drone surveying, blockchain traceability, and IoT-enabled precision agriculture with hardware-as-a-service models.",
    tag: "TECHNOLOGY",
  },
  {
    icon: Landmark,
    title: "Climate Finance & ESG",
    description: "Carbon credit certification, ESG audit frameworks, and sustainable finance pathways for agricultural enterprises.",
    tag: "FINANCE",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const VerticalsSection = () => {
  return (
    <section className="section-padding" id="solutions">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-mono text-sm uppercase mb-3">Our Solutions</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Five Pillars of Agricultural Transformation
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            An integrated ecosystem of services designed to modernize Indian agriculture from field to finance.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {verticals.map((v) => (
            <motion.div
              key={v.tag}
              variants={item}
              className="group glass-card p-8 hover:shadow-lg hover:border-secondary/30 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                  <v.icon className="w-5 h-5 text-secondary" strokeWidth={1.5} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {v.tag}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-3">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VerticalsSection;
