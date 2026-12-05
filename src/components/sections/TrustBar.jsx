import { Container } from "../ui/Container";
import { Reveal } from "../ui/Reveal";
import { trustStats } from "../../constants/landing";

export function TrustBar() {
  return (
    <section id="Trust" className="py-10">
      <Container>
        <Reveal>
          <div className="glass-tint shadow-glass grid gap-6 rounded-3xl px-6 py-8 tablet:grid-cols-3 tablet:px-10">
            {trustStats.map((stat) => (
              <div key={stat.id} className="flex flex-col items-center gap-1 text-center">
                <span className="font-display text-2xl font-bold text-primary-content tablet:text-3xl">
                  {stat.label}
                </span>
                <span className="text-sm text-copy-light">{stat.hint}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
