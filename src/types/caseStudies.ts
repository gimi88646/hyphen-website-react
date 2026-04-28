export type CaseStudy = {
  slug: string;
  link: string;
  title: string;
  client: string;
  category: string;
  year: string;
  duration: string;
  tags: string[];
  heroImage: string;
  gallery: string[];
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial: {
    quote: string;
    author: string;
    position: string;
  };
};
