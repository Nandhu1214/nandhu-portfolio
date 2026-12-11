import { Fragment } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { processSteps } from "@/data/content";

/** One stage of the process: numbered badge + icon, centred title and line of copy. */
/** "Concept & Research" → ["Concept &", "Research"]; "Visual Production" → ["Visual", "Production"]. */
function splitTitle(title) {
  const cut = title.includes(" & ") ? title.indexOf(" & ") + 2 : title.lastIndexOf(" ");
  return [title.slice(0, cut).replace(/ &$/, "\u00a0&"), title.slice(cut + 1)];
}

function Step({ step }) {
  const [first, second] = splitTitle(step.title);
  return (
    <li
      data-reveal
      data-step
      className="step relative flex flex-col items-center rounded-[10px] border border-cream/15 bg-[linear-gradient(180deg,rgba(122,31,26,0.42),rgba(53,18,14,0.55))] px-4 pb-5 pt-4 text-center shadow-[inset_0_1px_0_rgba(248,229,203,0.06)] transition-colors duration-500 hover:border-ember/45"
    >
      <div className="mb-2.5 flex w-full items-center justify-center gap-4 lg:justify-start">
        <span className="step-badge flex size-10 shrink-0 items-center justify-center rounded-full border border-burnt bg-burnt font-heading text-sm font-bold tabular-nums text-cream shadow-[0_0_0_4px_rgba(163,60,39,0.18)]">
          {step.number}
        </span>
        <Icon name={step.icon} className="step-icon size-8 text-cream" strokeWidth={1.4} />
      </div>
      <h3 className="font-heading text-[1.15rem] font-bold leading-tight text-cream lg:text-[1.2rem]">
        {/* desktop: every title on two lines, as in the reference */}
        {first}
        <br className="hidden lg:block" /> {second}
      </h3>
      <p className="mt-1.5 text-pretty text-[0.9rem] leading-snug text-muted">{step.text}</p>
    </li>
  );
}

/** Connector between steps: right arrow on desktop, down arrow on smaller screens. */
function Connector() {
  return (
    <li aria-hidden="true" data-reveal className="flex items-center justify-center text-cream/80">
      <ArrowRight className="hidden size-6 lg:block" strokeWidth={1.5} />
      <ArrowDown className="size-5 lg:hidden" strokeWidth={1.5} />
    </li>
  );
}

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative border-t border-line bg-wine py-16 lg:py-14">
      <div
        aria-hidden="true"
        data-drift
        className="pointer-events-none absolute -inset-y-[8%] inset-x-0 bg-[radial-gradient(50%_80%_at_60%_50%,rgba(89,28,24,0.45),transparent_70%)]"
      />
      <div className="container-x relative grid gap-10 lg:grid-cols-[minmax(210px,0.75fr)_4fr] lg:items-center lg:gap-10 xl:gap-12">
        <SectionHeading eyebrow="Process" id="process-title" lines={["My", "creative", "process."]} />

        {/* the ordered list reads as a timeline: steps joined by arrows, with a progress rail on desktop */}
        <div data-timeline>
        <ol className="grid gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-3 xl:gap-4">
          {processSteps.map((step, i) => (
            <Fragment key={step.number}>
              <Step step={step} />
              {i < processSteps.length - 1 ? <Connector /> : null}
            </Fragment>
          ))}
        </ol>
        <div aria-hidden="true" className="relative mt-6 hidden h-px bg-line lg:block">
          <div data-rail-fill className="absolute inset-0 origin-left bg-gradient-to-r from-burnt via-ember to-ember/40" />
        </div>
        </div>
      </div>
    </section>
  );
}
