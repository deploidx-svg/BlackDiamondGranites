import { ShieldCheck, Droplets, Wind, Leaf, Recycle } from "lucide-react";
import sustainableStock from '@assets/stock_images/modern_sustainable_i_1715b137.jpg';

export default function Sustainability() {
  const features = [
    {
      icon: Droplets,
      title: "Zero Liquid Discharge",
      desc: "90% water reuse efficiency with advanced recycling systems."
    },
    {
      icon: ShieldCheck,
      title: "Fully Enclosed Units",
      desc: "Crushing and screening happens in sealed environments to contain noise and dust."
    },
    {
      icon: Wind,
      title: "Dust Suppression",
      desc: "Mist cannons and high-efficiency bag filters ensure clean air standards."
    },
    {
      icon: Recycle,
      title: "Value from Waste",
      desc: "Slurry is converted into value-added products, leaving zero waste."
    },
    {
      icon: Leaf,
      title: "Green Belt Zones",
      desc: "Dedicated buffer zones with vegetation to maintain ecological balance."
    }
  ];

  return (
    <section className="py-24 bg-card/30 border-y border-white/5 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 sticky top-24">
            <h2 className="text-4xl font-heading font-bold text-white mb-6">
              Built for <br/>
              <span className="text-accent">Environmental Compliance</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              The plant is engineered to meet and exceed environmental norms through advanced pollution control systems, efficient water management, and zero-waste processing.
            </p>
            <div className="rounded-xl overflow-hidden mb-8 border border-white/10 shadow-2xl">
              <img src={sustainableStock} alt="Sustainable Industrial Facility" className="w-full h-48 object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
            <div className="inline-block px-4 py-2 border border-accent/20 rounded-full bg-accent/5 text-accent text-sm font-medium">
              ISO 14001 Compliant Standards
            </div>
          </div>

          <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="p-8 bg-background border border-white/5 hover:border-accent/30 transition-colors duration-300 rounded-lg group"
              >
                <feature.icon className="w-10 h-10 text-secondary mb-6 group-hover:text-accent transition-colors" />
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}

            {/* Content Enrichment */}
            <div className="md:col-span-2 mt-8 p-8 bg-white/[0.02] border border-white/5 rounded-lg space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-xs">Regulatory Compliance</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    The facility is engineered to comply with environmental regulations prescribed by KSPCB, MoEFCC, and Construction & Demolition Waste Management Rules, 2016. Pollution control systems, water recycling infrastructure, and green belt development form the core of operational compliance.
                  </p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-xs">Zero Discharge Policy</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Our rigorous internal audits and automated monitoring systems ensure that no liquid or solid waste leaves the plant boundary. This commitment to Zero Liquid Discharge (ZLD) protects local water tables and aligns with global ESG investment criteria.
                  </p>
                </div>
              </div>
              <p className="text-sm font-bold text-accent uppercase tracking-[0.2em] pt-4 border-t border-white/5">
                Target: 100% waste utilization and zero discharge outside the premises.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
