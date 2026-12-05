import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { FaqItem } from "../ui/FaqItem";
import { Reveal } from "../ui/Reveal";
import { faq } from "../../constants/landing";

export function FaqSection() {
  return (
    <Section id="FAQ">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        </Reveal>
        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-4">
          {faq.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05}>
              <FaqItem question={item.question}>{item.answer}</FaqItem>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
