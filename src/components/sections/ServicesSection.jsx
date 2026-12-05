import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { IconCard } from "../ui/IconCard";
import { Reveal } from "../ui/Reveal";
import { Servicios } from "../../constants/servicios";

const check = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
  </svg>
);

export function ServicesSection() {
  return (
    <Section id="Services">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Levels of Service"
            title="Care that matches every rider"
            subtitle="From ambulatory riders to bariatric stretcher transport, we offer six levels of service (LOS)."
          />
        </Reveal>
        <div className="grid gap-6 tablet:grid-cols-2 laptop:grid-cols-3">
          {Servicios.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05} className="h-full">
              <IconCard icon={check} title={item.label} className="h-full">
                {item.description}
              </IconCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
