import { motion } from "framer-motion";
import { 
  Truck, 
  Layers, 
  Hammer, 
  Filter, 
  Settings, 
  Droplets, 
  Activity, 
  Pipette, 
  RefreshCw, 
  PackageCheck 
} from "lucide-react";
import { cn } from "@/lib/utils";
import machineStock from '@assets/stock_images/industrial_stone_cru_30a75893.jpg';

const MachineAnimation = ({ type }: { type: string }) => {
  switch (type) {
    case 'crushing':
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <motion.div 
            animate={{ scaleY: [1, 0.6, 1], y: [0, 5, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-6 bg-secondary/40 rounded-t-sm mb-4"
          />
          <div className="absolute bottom-4 w-12 h-2 bg-white/20 rounded-full" />
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], y: [0, 15], x: (i - 2) * 5 }}
              transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              className="absolute bottom-6 w-1 h-1 bg-secondary rounded-full"
            />
          ))}
        </div>
      );
    case 'washing':
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 border-2 border-dashed border-accent/40 rounded-full flex items-center justify-center"
          >
             <div className="w-2 h-2 bg-accent rounded-full" />
          </motion.div>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                scale: [0, 1, 0],
                x: Math.cos(i * 45) * 15,
                y: Math.sin(i * 45) * 15
              }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
              className="absolute w-1 h-1 bg-accent/60 rounded-full"
            />
          ))}
        </div>
      );
    case 'screening':
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          <motion.div
            animate={{ x: [-2, 2, -2], y: [-1, 1, -1] }}
            transition={{ duration: 0.1, repeat: Infinity }}
            className="w-12 h-1 bg-white/20 rounded-full"
          />
          <div className="absolute top-1/2 w-10 h-6 border border-white/10 rounded-sm" />
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, 20], opacity: [0, 1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
              className="absolute top-1/2 w-1 h-1 bg-secondary/40 rounded-full"
              style={{ left: `${20 + i * 12}%` }}
            />
          ))}
        </div>
      );
    default:
      return null;
  }
};

const steps = [
  { id: 1, title: "Granite Waste Intake", icon: Truck, desc: "Raw material collection and initial quality check" },
  { id: 2, title: "Pre-Sorting", icon: Layers, desc: "Separation of large contaminants and grading" },
  { id: 3, title: "Primary Crushing", subtitle: "(Jaw Crusher)", icon: Hammer, desc: "Size reduction for controlled material grading", animation: 'crushing' },
  { id: 4, title: "Screening", icon: Filter, desc: "Initial separation of material by size", animation: 'screening' },
  { id: 5, title: "Secondary / Tertiary Crushing", icon: Settings, desc: "Refined crushing for specific aggregate sizes", animation: 'crushing' },
  { id: 6, title: "Sand Washing", icon: Droplets, desc: "Washing removes impurities and recovers fines", animation: 'washing' },
  { id: 7, title: "Vibrating Screening", icon: Activity, desc: "Final precise sizing of aggregates and sand", animation: 'screening' },
  { id: 8, title: "Filter Press & Slurry Handling", icon: Pipette, desc: "Solid-liquid separation for waste management" },
  { id: 9, title: "Water Recycling", subtitle: "(Closed Loop)", icon: RefreshCw, desc: "Clarified water reused in washing cycle", animation: 'washing' },
  { id: 10, title: "Saleable Products & Stockpiling", icon: PackageCheck, desc: "Final certified products ready for dispatch" },
];

export default function ProcessFlow() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-end mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/3"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Closed-Loop Recycling Process
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our plant operates on a fully integrated, zero-waste recycling model where granite waste is systematically processed, reused, and converted into certified construction materials with no liquid discharge.
            </p>
          </motion.div>
          <div className="lg:w-1/3 rounded-xl overflow-hidden border border-white/10 h-32 w-full hidden lg:block relative group">
            <img src={machineStock} alt="Industrial Jaw Crusher" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" />
            <div className="absolute inset-0 bg-accent/10 mix-blend-overlay animate-pulse" />
          </div>
        </div>

        {/* Desktop Process Flow - Snake Layout */}
        <div className="hidden lg:grid grid-cols-4 gap-y-24 gap-x-12 relative">
          {steps.map((index_num, index) => {
            const step = steps[index];
            const row = Math.floor(index / 4);
            const isEvenRow = row % 2 === 0;
            const colIndex = index % 4;
            let gridCol = isEvenRow ? colIndex + 1 : 4 - colIndex;
            let gridRow = row + 1;
            
            let arrowType = null;
            if (index < steps.length - 1) {
              if (colIndex < 3) {
                 arrowType = isEvenRow ? 'right' : 'left';
              } else {
                 arrowType = 'down';
              }
            }
            
            return (
              <motion.div
                key={step.id}
                className="relative group"
                style={{ 
                  gridColumn: gridCol,
                  gridRow: gridRow
                }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="relative w-28 h-28 mb-6">
                    {/* Background Ring */}
                    <div className="absolute inset-0 rounded-3xl bg-card border border-white/10 group-hover:border-accent/50 transition-all duration-500 overflow-hidden">
                       {/* Animated Glow */}
                       <div className="absolute inset-0 bg-radial-gradient from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Real Motion Graphic Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      {step.animation ? (
                        <MachineAnimation type={step.animation} />
                      ) : (
                        <step.icon className="w-10 h-10 text-secondary group-hover:text-accent transition-all duration-500 group-hover:scale-110" />
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-accent transition-colors">{step.title}</h3>
                  {step.subtitle && <span className="text-xs text-secondary/60 uppercase tracking-widest block mb-2">{step.subtitle}</span>}
                  
                  <p className="text-sm text-muted-foreground mt-2 max-w-[220px] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {step.desc}
                  </p>
                </div>

                {/* Arrows with Flow Animation */}
                {index < steps.length - 1 && (
                  <div className={cn(
                    "absolute pointer-events-none z-0",
                    arrowType === 'right' && "top-14 -right-[60%] w-full flex justify-center",
                    arrowType === 'left' && "top-14 -left-[60%] w-full flex justify-center",
                    arrowType === 'down' && "top-28 left-1/2 -translate-x-1/2 h-24 flex items-center justify-center"
                  )}>
                    <div className={cn(
                      "relative",
                      (arrowType === 'right' || arrowType === 'left') ? "w-24 h-[2px]" : "w-[2px] h-16"
                    )}>
                      {/* Static Line */}
                      <div className="absolute inset-0 bg-white/5" />
                      
                      {/* Flowing Pulse */}
                      <motion.div
                        initial={{ left: arrowType === 'right' ? "-100%" : "100%", top: arrowType === 'down' ? "-100%" : 0 }}
                        animate={{ 
                          left: arrowType === 'right' ? "200%" : arrowType === 'left' ? "-200%" : 0,
                          top: arrowType === 'down' ? "200%" : 0
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className={cn(
                          "absolute bg-accent shadow-[0_0_10px_hsl(var(--color-accent))]",
                          (arrowType === 'right' || arrowType === 'left') ? "h-full w-12" : "w-full h-12"
                        )}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Process Flow - Timeline */}
        <div className="lg:hidden relative border-l border-white/10 ml-6 space-y-12">
          {steps.map((step) => (
            <div key={step.id} className="relative pl-12 group">
              <span className="absolute -left-[5px] top-0 w-[11px] h-[11px] rounded-full bg-card border border-white/20 group-hover:bg-accent group-hover:border-accent transition-colors duration-300" />
              <div className="flex items-start gap-4">
                <div className="p-4 rounded-xl bg-card border border-white/5">
                    <step.icon className="w-6 h-6 text-secondary" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                    {step.subtitle && <span className="text-xs text-secondary/60 uppercase tracking-widest block mb-1">{step.subtitle}</span>}
                    <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
