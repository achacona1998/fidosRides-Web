import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";
import { Reveal } from "../ui/Reveal";
import map from "../../assets/img/new/coverage-map.jpg";

export function CoverageSection() {
  return (
    <Section id="Coverage">
      <Container className="grid items-center gap-12 laptop:grid-cols-2">
        <SectionHeading
          align="left"
          eyebrow="Coverage"
          title="We cover all of South Florida"
          subtitle="Complete coverage across South Florida. If you are outside our main area, contact us and we will help you find a solution."
        />
        <Reveal>
          <GlassCard className="p-3">
            <img
              src={map}
              alt="Map of F.I.D.O.'s coverage area in South Florida"
              className="h-[320px] w-full rounded-xl object-cover tablet:h-[420px]"
            />
          </GlassCard>
        </Reveal>
      </Container>
    </Section>
  );
}
