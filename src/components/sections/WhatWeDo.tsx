

import europeMapImg from "@/assets/service-europe-map.jpg";
import euSymbolImg from "@/assets/service-eu-symbol.jpg";
import missionOrgImg from "@/assets/mission-organization-management.jpg.asset.json";
import tradeShowImg from "@/assets/trade-show-amplification.jpg.asset.json";
import marketingImg from "@/assets/marketing-communication-strategy.jpg.asset.json";

const services = [
  {
    title: "Market Assessment & Business Expansion",
    description:
      "We evaluate opportunities for entering new markets or expanding existing operations, providing you with actionable insights to grow your business.",
    image: europeMapImg,
  },
  {
    title: "Targeted Commercial Development",
    description:
      "We help you build new commercial contacts in key sectors identified by you or suggested by our team, ensuring that every opportunity aligns with your business goals.",
    image: euSymbolImg,
  },
  {
    title: "Mission Organization & Management",
    description:
      "Our team organizes and manages business missions, facilitating valuable meetings and partnerships that drive growth.",
    image: missionOrgImg.url,
  },
  {
    title: "Strategic Trade Show Amplification",
    description:
      "Our team helps you choose the right trade show for your goals and arrange the best way of representation, logistics, side events, potential customer visits.",
    image: tradeShowImg.url,
  },
  {
    title: "Marketing & Communication Strategy",
    description:
      "We develop effective marketing and communication initiatives to strengthen your presence and impact in international markets.",
    image: marketingImg.url,
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="section-padding bg-background scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            What We Do
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Structured services designed to reduce risk and accelerate your 
            European market entry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-elegant transition-shadow duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-36 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                {/* Bottom gradient fade */}
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-card to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-card-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-card-foreground/80 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
