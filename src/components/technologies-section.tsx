import { TechMarquee } from "./tech-marquee"

export function TechnologiesSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mb-10">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium">
            <span className="uppercase tracking-wider text-primary">TECHS WE WORK ON</span>
          </div>
        </div>
      </div>

      <div className="space-y-12">
        <TechMarquee direction="left" baseVelocity={3} />
        <TechMarquee direction="right" baseVelocity={3} />
      </div>
    </section>
  )
}
