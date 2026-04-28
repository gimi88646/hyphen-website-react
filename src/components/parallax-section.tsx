import { ParallaxText } from "./parallax-text"

export function ParallaxSection() {
  return (
    <section className="py-32 bg-black overflow-hidden">
      <div className="space-y-12">
        <div className="flex flex-col gap-4">
          <ParallaxText baseVelocity={20} direction="left">
            <h2 className="text-8xl font-bold tracking-tighter text-white">
              INNOVATIVE <span className="text-primary">SOLUTIONS</span> FOR MODERN BUSINESSES
            </h2>
          </ParallaxText>

          <ParallaxText baseVelocity={15} direction="right">
            <h2 className="text-8xl font-bold tracking-tighter text-white">
              TRANSFORMING <span className="text-primary">IDEAS</span> INTO DIGITAL REALITY
            </h2>
          </ParallaxText>

          <ParallaxText baseVelocity={25} direction="left">
            <h2 className="text-8xl font-bold tracking-tighter text-white">
              CUTTING-EDGE <span className="text-primary">TECHNOLOGY</span> EXPERTISE
            </h2>
          </ParallaxText>
        </div>
      </div>
    </section>
  )
}
