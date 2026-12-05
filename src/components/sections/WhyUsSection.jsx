import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { GlassCard } from "../ui/GlassCard";
import { IconCard } from "../ui/IconCard";
import { Reveal } from "../ui/Reveal";
import { whyUs } from "../../constants/landing";
import { Logo } from "../../assets/svg/Logo";
import teamImg from "../../assets/img/new/brand-team.jpg";

const shieldIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 15-4-4 1.41-1.41L10 13.17l6.59-6.59L18 8l-8 8z" />
  </svg>
);

export function WhyUsSection() {
  return (
    <Section id="About">
      <Container className="flex flex-col gap-14">
        <div className="grid items-center gap-12 laptop:grid-cols-2">
          <Reveal className="flex flex-col gap-6">
            <p className="text-lg text-copy-light laptop:text-xl">
              <span className="font-bold text-primary-content">
                F.I.D.O.&apos;s Transportation
              </span>{" "}
              is the link between transportation companies and riders, making it
              easy, fast, and safer to find the best ride option. We work with
              companies such as Non-Emergency Medical Transport (NEMT) providers
              and general transportation riders.
            </p>
            <p className="font-display text-xl font-bold text-primary-content laptop:text-2xl">
              ...finding a good ride has never been easier...
            </p>
            <Logo className="h-auto w-40 text-primary-content" />
          </Reveal>
          <Reveal>
            <GlassCard className="p-3">
              <img
                src={teamImg}
                alt="F.I.D.O.'s Transportation team"
                className="h-[360px] w-full rounded-xl object-cover"
              />
            </GlassCard>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 tablet:grid-cols-2 laptop:grid-cols-4">
          {whyUs.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.05} className="h-full">
              <IconCard icon={shieldIcon} title={item.title} className="h-full">
                {item.description}
              </IconCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
