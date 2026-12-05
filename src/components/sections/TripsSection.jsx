import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { IconCard } from "../ui/IconCard";
import { Reveal } from "../ui/Reveal";
import { trips } from "../../constants/trips";

const routeIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 15.18V7c0-2.21-1.79-4-4-4s-4 1.79-4 4v10c0 1.1-.9 2-2 2s-2-.9-2-2V8.82C8.16 8.4 9 7.3 9 6c0-1.66-1.34-3-3-3S3 4.34 3 6c0 1.3.84 2.4 2 2.82V17c0 2.21 1.79 4 4 4s4-1.79 4-4V7c0-1.1.9-2 2-2s2 .9 2 2v8.18c-1.16.42-2 1.52-2 2.82 0 1.66 1.34 3 3 3s3-1.34 3-3c0-1.3-.84-2.4-2-2.82z" />
  </svg>
);

export function TripsSection() {
  return (
    <Section id="Trips">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Trip types"
            title="Trips built around every need"
            subtitle="Round trips, multi-stop routes and one-way transfers, arranged around each rider's schedule."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 tablet:grid-cols-2 laptop:grid-cols-4">
          {trips.map((trip, i) => (
            <Reveal key={trip.id} delay={i * 0.05} className="h-full">
              <IconCard icon={routeIcon} title={trip.title} className="h-full">
                {trip.description}
              </IconCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
