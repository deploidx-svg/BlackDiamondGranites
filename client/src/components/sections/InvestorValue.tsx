import { TrendingUp, CheckCircle, Scaling, Globe } from "lucide-react";
import investorStock from '@assets/stock_images/investors_in_busines_92f458a9.jpg';

export default function InvestorValue() {
  const values = [
    { icon: Globe, text: "Reduced dependency on natural sand and quarrying" },
    { icon: CheckCircle, text: "Strong regulatory positioning and approval readiness" },
    { icon: Scaling, text: "Scalable operations on large land parcel" },
    { icon: TrendingUp, text: "Consistent demand from regional infrastructure development" },
  ];

  return (
    <section className="py-24 bg-linear-to-b from-card to-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-heading font-bold text-white mb-8 leading-tight">
              Designed for <br/>
              <span className="text-transparent bg-clip-text bg-linear-to-r from-secondary to-white">Long-Term Value</span>
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground">
                This facility represents a future-ready industrial model aligned with circular economy principles, regulatory frameworks, and sustainable infrastructure growth.
              </p>
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-inner my-8">
                <img src={investorStock} alt="Investor Site Visit" className="w-full h-64 object-cover" />
              </div>
              <p className="text-lg text-muted-foreground">
                We bridge the gap between industrial waste management and the growing demand for sustainable construction materials.
              </p>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((item, i) => (
                <div key={i} className="bg-background/50 border border-white/5 p-6 rounded-lg flex flex-col gap-4 hover:border-secondary/30 transition-colors">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-secondary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <p className="text-white font-medium leading-snug">{item.text}</p>
                </div>
              ))}
              
              <div className="col-span-1 sm:col-span-2 bg-accent/10 border border-accent/20 p-6 rounded-lg flex items-center justify-center text-center">
                <p className="text-accent font-medium">Environmentally responsible revenue generation</p>
              </div>
            </div>

            {/* Content Enrichment */}
            <div className="mt-8 space-y-6">
              <div className="bg-white/[0.02] p-6 rounded-xl border border-white/5">
                <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-xs">Operational Efficiency</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The project leverages an existing 250 TPH crusher unit, reducing initial capital expenditure while enabling large-scale recycling operations. The availability of 6 acres of land supports efficient plant layout, stockyard management, water treatment facilities, and future capacity expansion.
                </p>
              </div>
              <div className="bg-white/[0.02] p-6 rounded-xl border border-white/5">
                <h4 className="text-white font-bold mb-3 uppercase tracking-wider text-xs">Market Strategic Positioning</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  With rapid urbanization and strict sand mining regulations, our certified recycled products are positioned to meet the high demand from Tier-1 developers and government infrastructure projects, ensuring a stable and growing revenue stream.
                </p>
              </div>
              <p className="text-base font-bold text-white tracking-wide border-l-2 border-accent pl-4 italic">
                The model is designed for long-term operational stability, regulatory readiness, and sustainable revenue generation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
