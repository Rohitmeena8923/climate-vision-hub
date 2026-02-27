import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding" id="about">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-mono text-sm uppercase mb-4">Get Started</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Ready to Build Climate-Resilient Agriculture?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Whether you're an enterprise seeking advisory or an expert looking to contribute, 
            our platform connects you to India's most critical agricultural challenges.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="text-base px-8 py-6">
              Request Advisory
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <Button variant="heroOutline" size="lg" className="text-base px-8 py-6">
              Join as Expert
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
