import { motion } from "framer-motion";
import heroImage from "@/assets/hero-landscape.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Indian agricultural landscape with climate data overlay"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-transparent" />
      </div>

      {/* Scan Line Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-0 right-0 h-px bg-secondary/40 animate-scan" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-padding w-full">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-mono text-sm text-secondary tracking-[0.25em] uppercase mb-6"
          >
            Climate Intelligence Platform
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
          >
            Transforming Indian Agriculture through Climate Intelligence
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mb-10 font-light"
          >
            End-to-end advisory for sustainable agriculture — from satellite-driven climate analytics 
            to ESG-compliant carbon finance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button variant="hero" size="lg" className="text-base px-8 py-6">
              Consult an Expert
            </Button>
            <Button variant="heroOutline" size="lg" className="text-base px-8 py-6 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              Post a Challenge
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Data Points Decorative */}
      <div className="absolute bottom-8 right-8 md:right-16 hidden md:block">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="font-mono text-xs text-primary-foreground/50 space-y-1 text-right"
        >
          <p>LAT 20.5937° N</p>
          <p>LON 78.9629° E</p>
          <p>NDVI 0.72 — ACTIVE</p>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
