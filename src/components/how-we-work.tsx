import { motion } from "framer-motion";
import {
  ClipboardList,
  Code,
  Cpu,
  LineChart,
  Lightbulb,
  Rocket,
  Settings,
} from "lucide-react";

const steps = [
  {
    icon: <ClipboardList className="h-8 w-8 text-primary" />,
    title: "Requirements Gathering",
    description:
      "We start by understanding your business needs, goals, and challenges through in-depth consultations.",
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: "Strategy & Planning",
    description:
      "Our team develops a comprehensive strategy and project roadmap tailored to your specific requirements.",
  },
  {
    icon: <Settings className="h-8 w-8 text-primary" />,
    title: "Design & Prototyping",
    description:
      "We create wireframes and interactive prototypes to visualize the solution before development begins.",
  },
  {
    icon: <Code className="h-8 w-8 text-primary" />,
    title: "Development",
    description:
      "Our expert developers build your solution using cutting-edge technologies and best practices.",
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: "Testing & QA",
    description:
      "Rigorous testing ensures your solution is robust, secure, and performs optimally across all platforms.",
  },
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: "Deployment",
    description:
      "We handle the seamless deployment of your solution, ensuring a smooth transition to production.",
  },
  {
    icon: <LineChart className="h-8 w-8 text-primary" />,
    title: "Maintenance & Support",
    description:
      "Our relationship continues with ongoing support, updates, and performance optimization.",
  },
];

export function HowWeWork() {
  return (
    <section className="pb-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our proven process ensures successful project delivery from concept
            to completion.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/20 hidden md:block" />

          <div className="space-y-12 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center gap-8`}
              >
                <div
                  className={`md:w-1/2 ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-muted service-card">
                  {step.icon}
                </div>

                <div className="md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
