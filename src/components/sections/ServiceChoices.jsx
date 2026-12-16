import { drawServices } from "../../../shared/draw-services.mjs";

const descriptions = {
  Standard: "A convenient home visit for routine blood work ordered by your healthcare provider.",
  "Specialty kit": "One kit for one person, with required processing and UPS or FedEx shipping included.",
  "Specialty kit and routine": "One kit and routine blood work for the same person, with kit shipping and routine specimen delivery included.",
};

export default function ServiceChoices() {
  return (
    <section id="choose-service" className="scroll-mt-24 bg-muted px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-heading text-3xl font-semibold text-primary">Choose your blood collection service</h2>
        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {drawServices.filter(service => Object.hasOwn(descriptions, service.value)).map(service => (
            <article key={service.value} className="flex flex-col rounded-xl bg-white p-6 shadow-gt">
              <h3 className="font-heading text-xl font-semibold text-primary">{service.label}</h3>
              <p className="mt-3 text-3xl font-bold text-primary">${service.fee / 100}</p>
              <p className="mt-3 flex-1 text-base leading-relaxed text-foreground/70">{descriptions[service.value]}</p>
              <a
                href={`/?service=${encodeURIComponent(service.value)}#book`}
                className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-xl bg-primary px-5 py-3 font-semibold text-white transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
              >
                Book {service.value === "Standard" ? "a routine draw" : service.value === "Specialty kit" ? "a specialty kit" : "kit + routine"}
              </a>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-foreground/70">
          Each price covers one person and the first 25 one-way driving miles. Additional miles are $0.75 each. Laboratory testing fees are separate.
          Please call (402) 739-9898 before booking a specialty kit to confirm processing requirements.
        </p>
        <a href="/services" className="mt-3 inline-flex font-semibold text-primary underline">View all services and pricing</a>
      </div>
    </section>
  );
}
