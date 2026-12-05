import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { StepCard } from "../ui/StepCard";
import { Reveal } from "../ui/Reveal";
import { Button } from "../ui/Button";
import { steps, contact } from "../../constants/landing";

export function HowItWorks() {
  return (
    <Section id="HowItWorks">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title="Booking a ride takes three simple steps"
          />
        </Reveal>
        <div className="grid gap-6 tablet:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.id} delay={i * 0.1} className="h-full">
              <StepCard step={step.id} title={step.title}>
                {step.description}
              </StepCard>
            </Reveal>
          ))}
        </div>
        <Reveal className="flex justify-center">
          <Button href={contact.phoneHref} size="lg">
            Call {contact.phone}
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
