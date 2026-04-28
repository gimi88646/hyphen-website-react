import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  ChartNetwork,
  CloudCog,
  CodeXml,
  Mail,
  PencilRuler,
  Rocket,
  ServerCog,
  Sparkles,
  TabletSmartphone,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { ContactForm } from "@/components/contact-form";
import { Header } from "@/components/header";
import { HowWeWork } from "@/components/how-we-work";
import { TechsList } from "@/components/techs-list";
import { CaseStudy } from "@/types/caseStudies";
import { CaseStudiesMap } from "@/constants";
import { ProblemsWeSolve } from "@/components/problems-we-solve";

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        // Delay slightly to ensure page is rendered and images are largely loaded
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <Header />

      <main className="flex-1 ">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32 lg:py-40 purple-gradient">
          <div className="container flex flex-col items-center text-center">
            <div className="inline-flex ring-1 ring-primary/20 items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-normal mb-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="uppercase tracking-wider bg-gradient-to-r from-[#c63cea] via-[#d135d3] to-[#eb248f] inline-block text-transparent bg-clip-text">
                Building Custom Software Solutions
              </span>
              <Sparkles className="w-4 h-4 text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl mb-6">
              We Build, You Grow.
              <br />
              <div className="text-xl text-muted-foreground max-w-2xl">
                Your on-call tech workshop — from first commit to final launch.
              </div>
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mb-12">
              Forget tech headaches. We handle the code, the bugs, <br /> the
              servers — the whole messy backend — so you can stay <br />{" "}
              laser-focused on your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <a href="#contact">
                <Button className="rounded-full px-6 py-6 text-base" size="lg">
                  Get In Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
          {/* Services Section */}
          <section id="services" className="pt-20 max-w-6xl mx-auto">
            <div className="container">
              <div className="grid grid-cols-1 md:grid-cols-3  gap-8">
                <ServiceCard
                  icon={<BrainCircuit className="h-10 w-10 text-primary" />}
                  title="Generative AI Solutions"
                  description="We build tools and products powered by Large Language Models (LLMs) and diffusion models — from content creation assistants and AI chatbots to image and video generation platforms using OpenAI, Stability AI, and similar APIs."
                />
                <ServiceCard
                  icon={<Bot className="h-10 w-10 text-primary" />}
                  title="AI & Machine Learning Services"
                  description="We develop AI-driven solutions such as chatbots, recommendation systems, predictive analytics, and more using state-of-the-art machine learning frameworks and models."
                />
                <ServiceCard
                  icon={<CodeXml className="h-10 w-10 text-primary" />}
                  title="Web App Development"
                  description="We specialize in full-stack development using modern frameworks like React, Next.js, Node.js, and more. From MVPs to complex enterprise apps, we deliver reliable, responsive, and secure web solutions."
                />
                <ServiceCard
                  icon={<TabletSmartphone className="h-10 w-10 text-primary" />}
                  title="Mobile App Development"
                  description="We craft native and cross-platform mobile apps using technologies like React Native and Flutter, ensuring seamless user experience, smooth performance, and market readiness."
                />
                <ServiceCard
                  icon={<ChartNetwork className="h-10 w-10 text-primary" />}
                  title="SaaS Development"
                  description="We help you launch your SaaS business with custom architecture, multi-tenancy, secure billing, user management, and scalable infrastructure. Whether you're a startup or scaling company, we've got your tech covered."
                />
                <ServiceCard
                  icon={<Rocket className="h-10 w-10 text-primary" />}
                  title="MVP Development"
                  description="We help founders and startups build Minimum Viable Products (MVPs) to validate ideas quickly and cost-effectively. Our process focuses on rapid prototyping, lean development, and user feedback loops."
                />
                <ServiceCard
                  icon={<CloudCog className="h-10 w-10 text-primary" />}
                  title="Cloud & DevOps"
                  description="Scalable infrastructure. Automated deployments. Peace of mind.
We offer cloud-native solutions, infrastructure setup, CI/CD pipelines, and monitoring using AWS, GCP, Docker, Kubernetes, and more. Optimize your uptime, speed, and scalability with modern DevOps practices."
                />
                <ServiceCard
                  icon={<PencilRuler className="h-10 w-10 text-primary" />}
                  title="UI/UX Design"
                  description="We create intuitive, user-centered designs for web and mobile products. Our design process is rooted in research, usability, and aesthetics to ensure your product not only works well but also looks stunning."
                />
                <ServiceCard
                  icon={<ServerCog className="h-10 w-10 text-primary" />}
                  title="API & System Integration"
                  description="We build and integrate RESTful and GraphQL APIs, payment gateways, CRMs, third-party services, and more to streamline your operations and create seamless digital workflows."
                />
              </div>
            </div>
          </section>
        </section>

        {/* How We Work Section */}
        <HowWeWork />

        {/* Tech we work on */}
        <TechsList />
        <ProblemsWeSolve />
        {/* Featured Case Studies */}
        <section id="work" className="pt-10">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Featured Case Studies
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl">
                  Explore some of our recent projects and see how we've helped
                  our clients achieve their goals.
                </p>
              </div>
              <Link to="/case-studies" className="mt-4 md:mt-0">
                <Button variant="outline" className="rounded-full">
                  View All Case Studies
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
              {Object.values(CaseStudiesMap)
                .slice(0, 2)
                .map((caseStudy: CaseStudy) => (
                  <FeaturedCaseStudy
                    key={caseStudy.slug}
                    caseStudy={caseStudy}
                  />
                ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 purple-gradient">
          <div className="container">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <div className="relative rounded-lg overflow-hidden h-[400px] md:h-[600px]">
                  <img
                    src="/whoweare.jpg"
                    alt="About our company"
                    width={600}
                    height={600}
                    className="rounded-xl"
                  />
                </div>
              </div>
              <div className="md:w-1/2 space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">Who We Are</h2>
                <p className="text-lg text-muted-foreground">
                  You didn't start your business to debug servers or wire up
                  APIs. That's where we come in. Think of us as your
                  behind-the-scenes tech crew — the builders, the optimizers,
                  the problem-solvers. We don't just deliver code. We bring
                  structure, speed, and sanity to your product roadmap. Whether
                  it's launching your MVP, scaling your SaaS, or plugging in
                  with your in-house team — we're here to keep the wheels
                  turning while you lead the way.
                </p>
                <p className="text-lg text-muted-foreground">
                  Our team of expert developers, designers, and consultants work
                  collaboratively to deliver solutions that are not only
                  technically excellent but also aligned with your business
                  objectives.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="flex flex-col">
                    <span className="text-4xl font-bold text-primary">
                      95%
                    </span>
                    <span className="text-muted-foreground">
                      Client Satisfaction
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-4xl font-bold text-primary">4</span>
                    <span className="text-muted-foreground">Weeks to Launch MVP</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-4xl font-bold text-primary">15+</span>
                    <span className="text-muted-foreground">Modern Tech Stacks</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-4xl font-bold text-primary">80%</span>
                    <span className="text-muted-foreground">
                      Clients Return for More
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-20 purple-gradient">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                What Our Clients Say
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Don't just take our word for it - hear from some of our
                satisfied clients.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <TestimonialCard
                quote="Backend APIs and Frontend pages were received as per the requirements along with a detailed demo of the work till date on a call was received. Timlines were met, overall a good experience."
                author="Akash Mishra"
                company="CEO, Fanverse Tech, India."
              />
              <TestimonialCard
                quote="Great Team, Great Job. honest about their skills and willing to learn."
                author="Aaron Salian"
                company="CEO, MyTag LLC"
              />
              <TestimonialCard
                quote="Working with Hyphen Systems for my startup Ohweego was a great experience. They built everything from scratch and delivered a great product."
                author="Julio Aviles"
                company="Founder, Ohweego"
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Get In Touch
                </h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Ready to start your next project? Contact us today for a free
                  consultation.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <Mail className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium">Email Us</h3>
                      <p className="text-muted-foreground">
                        hyphensystems@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="service-card p-8 rounded-xl">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12">
        <div className="flex container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-bold text-xl">
                <img
                  src="/logo.svg"
                  alt="Hyphens System Logo"
                  className="h-fit w-36"
                />
              </div>
              <p className="text-muted-foreground">
                With us you don't worry about the tech, we take care of it.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Hyphen Systems. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeaturedCaseStudy({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link to={`/case-studies/${caseStudy.slug}`} className="group block">
      <div className="rounded-xl overflow-hidden transition-all duration-300 bg-card/50 hover:shadow-[0_0_25px_rgba(149,76,233,0.2)] border border-border/50 h-full">
        <div className="relative h-60 overflow-hidden">
          <img
            src={caseStudy.heroImage ?? ""}
            alt={caseStudy.category ?? ""}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-sm font-medium text-primary mb-1">
              {caseStudy.category ?? ""}
            </p>
            <h3 className="text-xl font-bold">{caseStudy.title ?? ""}</h3>
          </div>
        </div>
        <div className="p-6">
          <p className="text-muted-foreground mb-4">
            {caseStudy.overview ?? ""}
          </p>
          <div className="flex items-center text-primary font-medium">
            <span>View Case Study</span>
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}
