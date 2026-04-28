import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { CaseStudiesMap } from "@/constants";
import { Header } from "@/components/header";

export default function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const caseStudy = CaseStudiesMap[slug as keyof typeof CaseStudiesMap];

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Header />
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
          <Link to="/case-studies" className="text-primary hover:underline">
            Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Header with gradient overlay */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <img
          src={caseStudy.heroImage || "/placeholder.svg"}
          alt={caseStudy.title}
          className="object-cover w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>

        <div className="absolute inset-0 flex items-center">
          <div className="container">
            <Link
              to="/case-studies"
              className="inline-flex items-center text-sm mb-6 hover:text-primary transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Case Studies
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 max-w-3xl">
              {caseStudy.title}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mb-6">
              {caseStudy.overview}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {caseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Project details */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">The Challenge</h2>
                <p className="text-muted-foreground">{caseStudy.challenge}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Our Solution</h2>
                <p className="text-muted-foreground">{caseStudy.solution}</p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Results</h2>
                <ul className="space-y-2">
                  {caseStudy.results.map((result, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span className="text-muted-foreground">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="service-card p-6 rounded-lg h-fit">
              <h3 className="text-xl font-bold mb-4">Project Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Client</p>
                  <p className="font-medium">{caseStudy.client}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <p className="font-medium">{caseStudy.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Year</p>
                  <p className="font-medium">{caseStudy.year}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-medium">{caseStudy.duration}</p>
                </div>
                {/* <div className="pt-4">
                  <Button className="w-full rounded-full" asChild>
                    <a
                      href={caseStudy.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center"
                    >
                      Visit Project
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-muted/10">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8">Project Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudy.gallery.map((image, index) => (
              <div key={index} className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src={image || "/placeholder.svg"}
                  alt={`${caseStudy.title} screenshot ${index + 1}`}
                  className="w-full h-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16">
        <div className="container">
          <div className="service-card p-8 rounded-lg max-w-3xl mx-auto">
            <div className="mb-4">
              <svg
                width="45"
                height="36"
                className="text-primary/40"
                viewBox="0 0 45 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13.4 36C8.86667 36 5.2 34.4 2.4 31.2C0.8 28.8 0 25.8667 0 22.4C0 16.5333 2.13333 11.4667 6.4 7.2C10.6667 2.93333 16 0.533333 22.4 0L24.8 6.4C20.5333 7.2 16.9333 9.06667 14 12C11.0667 14.9333 9.6 18.1333 9.6 21.6C10.4 21.0667 11.7333 20.8 13.6 20.8C16.5333 20.8 18.9333 21.7333 20.8 23.6C22.6667 25.4667 23.6 27.8667 23.6 30.8C23.6 32.6667 22.6667 34.2667 20.8 35.6C18.9333 35.8667 16.3333 36 13.4 36ZM34.6 36C30.0667 36 26.4 34.4 23.6 31.2C22 28.8 21.2 25.8667 21.2 22.4C21.2 16.5333 23.3333 11.4667 27.6 7.2C31.8667 2.93333 37.2 0.533333 43.6 0L46 6.4C41.7333 7.2 38.1333 9.06667 35.2 12C32.2667 14.9333 30.8 18.1333 30.8 21.6C31.6 21.0667 32.9333 20.8 34.8 20.8C37.7333 20.8 40.1333 21.7333 42 23.6C43.8667 25.4667 44.8 27.8667 44.8 30.8C44.8 32.6667 43.8667 34.2667 42 35.6C40.1333 35.8667 37.5333 36 34.6 36Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <p className="text-xl mb-6">{caseStudy.testimonial.quote}</p>
            <div className="flex items-center">
              <div className="mr-4 h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">
                  {caseStudy.testimonial.author.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-semibold">{caseStudy.testimonial.author}</p>
                <p className="text-sm text-muted-foreground">
                  {caseStudy.testimonial.position}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary/20 to-purple-900/20">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to start your project?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Let's discuss how we can help transform your business with
            innovative technology solutions.
          </p>
          <Link to="/#contact">
            <Button size="lg" className="rounded-full px-8">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
