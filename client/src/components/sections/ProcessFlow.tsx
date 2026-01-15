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

const steps = [
  { id: 1, title: "Granite Waste Intake", icon: Truck, desc: "Raw material collection and initial quality check" },
  { id: 2, title: "Pre-Sorting", icon: Layers, desc: "Separation of large contaminants and grading" },
  { id: 3, title: "Primary Crushing", subtitle: "(Jaw Crusher)", icon: Hammer, desc: "Size reduction for controlled material grading" },
  { id: 4, title: "Screening", icon: Filter, desc: "Initial separation of material by size" },
  { id: 5, title: "Secondary / Tertiary Crushing", icon: Settings, desc: "Refined crushing for specific aggregate sizes" },
  { id: 6, title: "Sand Washing", icon: Droplets, desc: "Washing removes impurities and recovers fines" },
  { id: 7, title: "Vibrating Screening", icon: Activity, desc: "Final precise sizing of aggregates and sand" },
  { id: 8, title: "Filter Press & Slurry Handling", icon: Pipette, desc: "Solid-liquid separation for waste management" },
  { id: 9, title: "Water Recycling", subtitle: "(Closed Loop)", icon: RefreshCw, desc: "Clarified water reused in washing cycle" },
  { id: 10, title: "Saleable Products & Stockpiling", icon: PackageCheck, desc: "Final certified products ready for dispatch" },
];

export default function ProcessFlow() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 max-w-3xl"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Closed-Loop Recycling Process
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our plant operates on a fully integrated, zero-waste recycling model where granite waste is systematically processed, reused, and converted into certified construction materials with no liquid discharge.
          </p>
        </motion.div>

        {/* Desktop Process Flow - Snake Layout */}
        <div className="hidden lg:grid grid-cols-4 gap-y-16 gap-x-8 relative">
          {/* Connecting Lines Layer (SVG Overlay could go here, but using CSS borders for simplicity and robustness) */}
          
          {steps.map((step, index) => {
            // Determine row and direction
            const row = Math.floor(index / 4);
            const isEvenRow = row % 2 === 0;
            const colIndex = index % 4;
            
            // Logic for snake layout ordering
            // Row 0: 0, 1, 2, 3 (Left to Right)
            // Row 1: 7, 6, 5, 4 (Right to Left)
            // Row 2: 8, 9, 10, (11) (Left to Right)
            
            // We need to render them in the visual order (0-3, then 4-7 reversed visually, etc)
            // But the array is linear. 
            // Better approach: Render straight grid, visually manipulate order? No, DOM order matters for screen readers.
            // Let's stick to a visual grid where we place items carefully or use a path line.
            
            // Actually, a simpler way for the "Snake" effect with pure Grid is tricky with just one map.
            // Let's manually position the items in the grid based on the visual flow needed.
            
            // Grid Position Calculation
            let gridCol = isEvenRow ? colIndex + 1 : 4 - colIndex;
            let gridRow = row + 1;
            
            // For the last row (Row 2, items 8, 9, 10)
            // It needs to go Left to Right.
            // Item 8 (index 8) -> Row 2, Col 1
            // Item 9 (index 9) -> Row 2, Col 2
            // Item 10 (index 10) -> Row 2, Col 3
            
            // Connecting Arrow Logic
            let arrowType = null;
            if (index < steps.length - 1) {
              if (colIndex < 3) {
                 // Standard horizontal flow
                 arrowType = isEvenRow ? 'right' : 'left';
              } else {
                 // End of row, go down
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
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-2xl bg-card border border-white/10 flex items-center justify-center mb-6 group-hover:border-accent/50 group-hover:shadow-[0_0_30px_-5px_hsl(var(--color-accent)/0.3)] transition-all duration-500">
                    <step.icon className="w-8 h-8 text-secondary group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-accent transition-colors">{step.title}</h3>
                  {step.subtitle && <span className="text-sm text-secondary block mb-2">{step.subtitle}</span>}
                  
                  {/* Hover Reveal Description */}
                  <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100">
                    <p className="text-xs text-muted-foreground mt-2 max-w-[200px] border-t border-white/10 pt-2">
                      {step.desc}
                    </p>
                  </div>
                </div>

                {/* Arrows */}
                {index < steps.length - 1 && (
                  <div className={cn(
                    "absolute pointer-events-none",
                    arrowType === 'right' && "top-10 -right-[50%] w-full flex justify-center",
                    arrowType === 'left' && "top-10 -left-[50%] w-full flex justify-center",
                    arrowType === 'down' && "top-20 left-1/2 -translate-x-1/2 h-16 flex items-center justify-center flex-col"
                  )}>
                    <motion.div
                      initial={{ opacity: 0.2 }}
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      className={cn(
                        "bg-secondary",
                        (arrowType === 'right' || arrowType === 'left') && "h-[2px] w-full max-w-[80px]",
                        arrowType === 'down' && "w-[2px] h-full min-h-[40px]"
                      )}
                    />
                    {/* Arrow head */}
                    <motion.div 
                         initial={{ opacity: 0.2 }}
                         animate={{ opacity: [0.2, 1, 0.2] }}
                         transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 + 0.5 }}
                        className={cn(
                            "w-2 h-2 border-r-2 border-b-2 border-secondary absolute",
                            arrowType === 'right' && "right-[20%] top-1/2 -translate-y-1/2 -rotate-45",
                            arrowType === 'left' && "left-[20%] top-1/2 -translate-y-1/2 rotate-135",
                            arrowType === 'down' && "bottom-0 rotate-45"
                        )}
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Process Flow - Timeline */}
        <div className="lg:hidden relative border-l border-white/10 ml-6 space-y-12">
          {steps.map((step, index) => (
            <div key={step.id} className="relative pl-12 group">
              <span className="absolute -left-[5px] top-0 w-[11px] h-[11px] rounded-full bg-card border border-white/20 group-hover:bg-accent group-hover:border-accent transition-colors duration-300" />
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-card border border-white/5">
                    <step.icon className="w-5 h-5 text-secondary" />
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                    {step.subtitle && <span className="text-sm text-secondary block mb-1">{step.subtitle}</span>}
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
