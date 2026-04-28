import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/header";
import { CaseStudy } from "@/types/caseStudies";
import { CaseStudiesMap } from "@/constants";

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 md:py-24 purple-gradient">
          <div className="container">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Our Case Studies</h1>
              <p className="text-xl text-muted-foreground mb-8">
                Explore our portfolio of successful projects and discover how we've helped businesses across various
                industries achieve their digital transformation goals.
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies Grid */}
        <section className="py-16">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.values(CaseStudiesMap).map((study: CaseStudy) => (
                <Link key={study.slug} to={`/case-studies/${study.slug}`} className="group block">
                  <div className="rounded-lg overflow-hidden transition-all duration-300 bg-card/50 hover:shadow-[0_0_25px_rgba(149,76,233,0.2)] border border-border/50">
                    <div className="relative h-60 overflow-hidden">
                      <img
                        src={study.heroImage || "/placeholder.svg"}
                        alt={study.title}
                        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-sm font-medium text-primary mb-1">{study.category}</p>
                        <h3 className="text-xl font-bold">{study.title}</h3>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-muted-foreground mb-4">{study.overview}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {study.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center text-primary font-medium">
                        <span>View Case Study</span>
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary/20 to-purple-900/20">
          <div className="container text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to start your project?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Let's discuss how we can help transform your business with innovative technology solutions.
            </p>
            <Link to="/#contact">
              <Button size="lg" className="rounded-full px-8">
                Get in Touch
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
