import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { Info } from "../../constants/info";

export function ContactSection() {
  return (
    <Section id="ContactUs">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Reach our dispatch 24/7"
            subtitle="Call, message or email us. Reservations by email require at least 24 hours' notice."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 tablet:grid-cols-3">
          {Info.map((item, i) => {
            const isExternal = item.link.startsWith("http");
            return (
              <Reveal key={item.id} delay={i * 0.05} className="h-full">
                <GlassCard className="flex h-full flex-col items-center gap-4 p-8 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/40 bg-[rgb(44_73_110/0.88)] text-white shadow-soft backdrop-blur-md backdrop-saturate-150">
                    {item.logo}
                  </span>
                  <h3 className="font-display text-lg font-bold text-primary-content">
                    {item.name}
                  </h3>
                  <p className="text-copy-light">{item.description}</p>
                  <Button
                    href={item.link}
                    variant="ghost"
                    className="mt-auto"
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {isExternal ? "Open" : "Contact"}
                  </Button>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
