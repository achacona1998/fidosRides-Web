import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { GlassCard } from "../ui/GlassCard";
import { contact } from "../../constants/landing";
import heroImg from "../../assets/img/new/hero-medical-transport.jpg";

function FloatingCard({ className = "", title, subtitle }) {
  return (
    <div className={`glass-strong shadow-float animate-float absolute rounded-2xl px-4 py-3 ${className}`}>
      <p className="font-display text-sm font-bold text-primary-content">{title}</p>
      {subtitle && <p className="text-xs text-copy-light">{subtitle}</p>}
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="Home" className="relative overflow-hidden pt-32 pb-20 laptop:pt-40">
      <Container className="grid items-center gap-12 laptop:grid-cols-2 laptop:gap-16">
        <div className="flex flex-col items-start gap-6">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-primary-dark">
              Non-Emergency Medical Transport
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-4xl font-bold leading-tight text-primary-content tablet:text-5xl laptop:text-6xl">
              Fast, Innovative Dispatch. Always Moving You Forward.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xl text-lg font-medium text-copy-light">
              We connect riders with trusted transportation companies to make every
              journey safe, simple, and fast across South Florida.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="w-full">
            <div className="flex flex-wrap gap-4">
              <Button href={contact.phoneHref} size="lg">
                Call {contact.phone}
              </Button>
              <Button
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
              >
                WhatsApp
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-wrap gap-3">
              <Badge>Available 24/7</Badge>
              <Badge>Licensed NEMT</Badge>
              <Badge>South Florida</Badge>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <GlassCard className="p-3">
            <img
              src={heroImg}
              alt="F.I.D.O.'s driver helping a rider board a medical transport van"
              className="h-[360px] w-full rounded-xl object-cover tablet:h-[460px]"
            />
          </GlassCard>
          <FloatingCard
            className="-left-3 top-8 laptop:-left-6"
            title="24/7 Dispatch"
            subtitle="Call any time"
          />
          <FloatingCard
            className="bottom-10 -right-3 laptop:-right-6"
            title="6 Levels of Service"
            subtitle="Ambulatory to stretcher"
          />
        </Reveal>
      </Container>
    </section>
  );
}
