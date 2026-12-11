import Image from "next/image";
import { Mail } from "lucide-react";
import { InstagramIcon, YoutubeIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import Button, { Magnetic } from "@/components/ui/Button";
import RevealText from "@/components/effects/RevealText";
import { contact, projectCta } from "@/data/site";

const icons = { email: Mail, instagram: InstagramIcon, youtube: YoutubeIcon, whatsapp: WhatsappIcon };

export default function Contact() {
  const entries = Object.entries(contact).filter(([, c]) => !c.placeholder);
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line bg-burgundy py-16 lg:py-14">
      <div
        aria-hidden="true"
        data-drift
        className="pointer-events-none absolute -inset-y-[8%] inset-x-0 -z-10 bg-[radial-gradient(50%_120%_at_0%_100%,rgba(163,60,39,0.35),transparent_70%),radial-gradient(40%_80%_at_100%_0%,rgba(89,28,24,0.7),transparent_70%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[45%] -right-[8%] -z-10 hidden h-[120%] w-[38%] opacity-70 lg:block">
        <Image src="/images/decorative/hero-ribbon-render.webp" alt="" fill sizes="38vw" className="object-contain object-right-bottom" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-28 bg-gradient-to-b from-transparent to-wine/70" />
      <div className="container-x grid items-center gap-12 lg:grid-cols-[auto_auto_1fr_auto] lg:gap-12">
        <RevealText
          as="h2"
          id="contact-title"
          className="heading-xl -skew-x-[7deg] text-[clamp(1.9rem,8.2vw,5rem)] sm:text-[clamp(2.6rem,6.2vw,5rem)] lg:text-[clamp(2.6rem,4.3vw,4.4rem)]"
          lineClassName="whitespace-nowrap leading-[0.98]"
          lines={["Have an idea?", { text: "Let’s make it real.", highlight: true }]}
        />

        <span aria-hidden="true" className="hidden h-36 w-px bg-line lg:block" />

        <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-1 lg:gap-0">
          {entries.map(([key, c]) => {
            const I = icons[key];
            const external = c.href.startsWith("http");
            return (
              <li key={key}>
                <a
                  href={c.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-11 items-center gap-4 text-cream/90 transition-colors hover:text-ember"
                >
                  <I className="size-6 shrink-0 transition-[transform,color] duration-500 ease-cinematic group-hover:-translate-y-0.5 group-hover:-rotate-[8deg] group-hover:text-ember group-focus-visible:text-ember" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    <span className="sr-only">{c.label}: </span>
                    <span className="relative block font-heading text-[1.05rem] after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ember after:transition-transform after:duration-500 after:ease-cinematic group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 lg:text-[1.1rem]">{c.display}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="lg:justify-self-end">
          <Magnetic><Button href={projectCta.href} size="lg" className="lg:h-16 lg:px-10 lg:text-[1.02rem]!">
            {projectCta.label}
          </Button></Magnetic>
        </div>
      </div>
    </section>
  );
}
