import { Section } from "../ui/Section";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { fleet } from "../../constants/landing";

export function FleetSection() {
  return (
    <Section id="Fleet">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Our fleet"
            title="Vehicles for every level of care"
            subtitle="From comfortable cars to medical vans, NEMT ambulances and group transport buses."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 tablet:grid-cols-2 laptop:grid-cols-4">
          {fleet.map((vehicle, i) => (
            <Reveal key={vehicle.id} delay={i * 0.05} className="h-full">
              <div className="glass shadow-glass card-3d group overflow-hidden rounded-2xl">
                <img
                  src={vehicle.img}
                  alt={vehicle.name}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-primary-content">
                    {vehicle.name}
                  </h3>
                  <p className="mt-2 text-copy-light">{vehicle.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
