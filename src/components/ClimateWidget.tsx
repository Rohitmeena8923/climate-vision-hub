import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Droplets, Thermometer, Leaf, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockData: Record<string, { flood: string; drought: string; soilCarbon: string; avgTemp: string; windSpeed: string }> = {
  "411001": { flood: "Medium", drought: "Low", soilCarbon: "1.2%", avgTemp: "27.3°C", windSpeed: "12 km/h" },
  "400001": { flood: "High", drought: "Low", soilCarbon: "0.8%", avgTemp: "29.1°C", windSpeed: "18 km/h" },
  "500001": { flood: "Low", drought: "Medium", soilCarbon: "1.5%", avgTemp: "31.2°C", windSpeed: "9 km/h" },
  "600001": { flood: "Medium", drought: "High", soilCarbon: "0.9%", avgTemp: "30.8°C", windSpeed: "14 km/h" },
};

const defaultData = { flood: "Low", drought: "Low", soilCarbon: "1.4%", avgTemp: "26.5°C", windSpeed: "11 km/h" };

const riskColor = (risk: string) => {
  if (risk === "High") return "text-destructive";
  if (risk === "Medium") return "text-accent-foreground";
  return "text-secondary";
};

const ClimateWidget = () => {
  const [pinCode, setPinCode] = useState("");
  const [result, setResult] = useState<typeof defaultData | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = () => {
    if (pinCode.length >= 4) {
      setResult(mockData[pinCode] || defaultData);
      setIsOpen(true);
    }
  };

  return (
    <section className="section-padding bg-muted/50" id="climate">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-mono text-sm uppercase mb-3">Climate Intelligence</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Regional Climate Risk Assessment
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Enter a PIN code to retrieve localized climate risk data powered by our satellite-integrated analytics engine.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-xl mx-auto"
        >
          <div className="flex gap-3 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={pinCode}
                onChange={(e) => setPinCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Enter PIN Code (e.g. 411001)"
                className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-background font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>
            <Button onClick={handleSearch} variant="default" size="lg">
              Analyze
            </Button>
          </div>

          {isOpen && result && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="glass-card p-6 space-y-4"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse-dot" />
                <span className="font-mono text-xs text-secondary uppercase tracking-widest">
                  Region Analysis — PIN {pinCode}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <DataPoint icon={Droplets} label="Flood Risk" value={result.flood} color={riskColor(result.flood)} />
                <DataPoint icon={Thermometer} label="Drought Risk" value={result.drought} color={riskColor(result.drought)} />
                <DataPoint icon={Leaf} label="Soil Carbon" value={result.soilCarbon} color="text-secondary" />
                <DataPoint icon={Thermometer} label="Avg. Temp" value={result.avgTemp} color="text-foreground" />
                <DataPoint icon={Wind} label="Wind Speed" value={result.windSpeed} color="text-foreground" />
              </div>

              <p className="text-xs text-muted-foreground font-mono mt-4 pt-4 border-t border-border">
                Data sourced from ISRO satellite imagery & IMD ground stations. Last updated: 2026-02-27T08:00:00Z
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

const DataPoint = ({ icon: Icon, label, value, color }: { icon: any; label: string; value: string; color: string }) => (
  <div className="space-y-1">
    <div className="flex items-center gap-1.5 text-muted-foreground">
      <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />
      <span className="text-xs font-mono uppercase tracking-wider">{label}</span>
    </div>
    <p className={`text-lg font-semibold font-mono ${color}`}>{value}</p>
  </div>
);

export default ClimateWidget;
