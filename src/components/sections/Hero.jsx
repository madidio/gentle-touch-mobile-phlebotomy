import React from "react";
import {
  CalendarHeart,
  Phone,
  ShieldCheck,
  Award,
  Clock,
  UserCheck,
} from "lucide-react";

const trustItems = [
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Award, label: "CPT (ASCP)" },
  { icon: Clock, label: "10+ Years Experience" },
  { icon: UserCheck, label: "Background Checked" },
];

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="flex min-h-[600px] flex-col lg:flex-row">
        {/* Left — Image */}
        <div className="relative order-2 min-h-[220px] flex-1 lg:order-1 lg:min-h-0 lg:w-1/2">
          <img
            src="/images/phlebotomy-tubes-hero.webp"
            alt="Blood collection tubes prepared for professional mobile phlebotomy"
            width="1400"
            height="788"
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        {/* Right — Content */}
        <div className="relative order-1 flex-1 bg-white lg:order-2 lg:w-1/2">
          <div className="flex h-full flex-col justify-center px-6 py-12 sm:px-10 lg:px-16 lg:py-20">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              <CalendarHeart className="h-4 w-4 text-primary" />
              Mobile Phlebotomy · Omaha Metro
            </span>

            <h1 className="mt-5 font-heading text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              At-Home Blood Draws in Omaha
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-foreground/70 sm:text-lg">
              Skip the trip to the lab. Gentle Touch brings professional blood
              collection to your home, workplace, or care community in Omaha
              and surrounding communities.
            </p>

            <p className="mt-4 text-base font-semibold text-primary">
              Routine visits $80 · Specialty kits $120
            </p>
            <p className="mt-2 text-sm text-foreground/70">
              First 25 one-way driving miles included. Laboratory testing fees are separate.
            </p>

            {/* CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#choose-service"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-gt-lg transition-all duration-200 hover:scale-[1.02] hover:bg-secondary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
              >
                <CalendarHeart className="h-5 w-5" />
                <span>Choose Your Service</span>
              </a>

              <a
                href="tel:+14027399898"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border-2 border-primary bg-transparent px-8 py-3.5 text-base font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20"
              >
                <Phone className="h-5 w-5" />
                <span>Call (402) 739-9898</span>
              </a>
            </div>

            {/* Trust Badge */}
            <div className="mt-8 border-t border-border pt-6">
              <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-accent px-5 py-3">
                {trustItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <React.Fragment key={item.label}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-white" />
                        <span className="text-sm font-medium text-white">
                          {item.label}
                        </span>
                      </div>

                      {index < trustItems.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden text-white/40 sm:inline"
                        >
                          |
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}