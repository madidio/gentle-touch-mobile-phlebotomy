import React from "react";
import { Droplet, Clock, Moon, Heart, Calendar } from "lucide-react";

// Set to false to hide the ASED service without affecting other services.
const asedServiceEnabled = true;

const services = [
  {
    icon: Droplet,
    title: "Standard Blood Draws",
    text: "Professional mobile blood collection for routine laboratory testing ordered by your healthcare provider.",
  },
  {
    icon: Clock,
    title: "Stat Blood Draws",
    text: "Priority mobile blood collection for time-sensitive lab orders and urgent testing needs.",
  },
  {
    icon: Moon,
    title: "Fasting Blood Draws",
    text: "Convenient early-morning mobile appointments for lab orders that require fasting.",
  },
  {
    icon: Heart,
    title: "Geriatric Phlebotomy",
    text: "Gentle, patient-centered blood draws for elderly and homebound patients in the comfort of home.",
  },
  {
    icon: Calendar,
    title: "Custom Scheduling",
    text: "Flexible mobile phlebotomy appointments designed around your scheduling needs.",
  },
];

export default function ServicesList() {
  return (
    <section className="w-full bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
            Mobile Blood Draw Services
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-foreground/60 sm:text-lg">
            Professional mobile phlebotomy services designed to make blood
            collection more convenient for patients throughout the Omaha Metro.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {services.map((s) => {
            const Icon = s.icon;

            return (
              <div
                key={s.title}
                className="flex items-start gap-4 rounded-xl bg-muted p-6 shadow-gt"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent">
                  <Icon className="h-6 w-6 text-secondary" />
                </div>

                <div>
                  <h3 className="font-heading text-lg font-semibold text-primary">
                    {s.title}
                  </h3>

                  <p className="mt-1 text-sm text-foreground/60">
                    {s.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {asedServiceEnabled && (
          <article id="ased" className="mt-5 rounded-xl bg-muted p-6 shadow-gt sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent">
                <Droplet className="h-6 w-6 text-secondary" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-lg font-semibold text-primary">
                  Autologous Serum Eye Drops (ASED) – Mobile Blood Collection &amp; Serum Preparation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  Gentle Touch Blood Draw, LLC works as an independent contractor with J Kohll RX Compounding Pharmacy to provide specialized mobile blood collection, serum preparation and specimen delivery for patients prescribed autologous serum eye drops.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  J Kohll RX handles all appointments, prescription processing, medication compounding and patient billing for this service. Please contact the pharmacy directly rather than using our regular booking or payment system.
                </p>
                <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                  <a href="https://www.jkohllrx.com" className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-primary px-5 py-3 text-center font-semibold text-white transition hover:opacity-90">
                    Contact J Kohll RX
                  </a>
                  <a href="tel:+14024080015" className="font-semibold text-primary underline">
                    402-408-0015
                  </a>
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}