import { CaseStudy } from "./types/caseStudies";

export const BUCKET_URL = "https://hyphen-project-assets-gp.s3.us-east-1.amazonaws.com/website-hyphensystems";
export const TEAM = "team";
export const SERVICES = "services";
export const TESTIMONIALS = "testimonials";
export const CONTACT = "contact";
export const ABOUT = "about";
export const HOME = "home";

export const CaseStudiesMap: { [key: string]: CaseStudy } = {
  ohweego: {
    link: "https://ohweego.com",
    slug: "ohweego",
    title: "Ohweego",
    client: "Ohweego",
    category: "Mobile App Development",
    year: "2024",
    duration: "6 months",
    tags: [
      "Web App Development",
      "React/Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
    ],
    heroImage: `${BUCKET_URL}/casestudies/ohweego-1.png`,
    gallery: [
      `${BUCKET_URL}/casestudies/ohweego-2.png`,
      `${BUCKET_URL}/casestudies/ohweego-3.png`,
      `${BUCKET_URL}/casestudies/ohweego-4.png`,
    ],
    overview: "A gamified platform designed for social media creators to track growth, unlock achievements, and stay consistent across platforms.",
    challenge: "The challenge was to keep creators consistently engaged and motivated while providing meaningful insights into their social media performance.",
    solution: "We built an interactive dashboard with milestone tracking, reward systems, and growth analytics to help creators visualize progress and compete with themselves.",
    results: [
      "Boosted creator engagement by 25% within the first month",
      "Onboarded 1,000+ creators in the beta phase",
      "Increased weekly user logins by 40%"
    ],
    testimonial: {
      quote: "Ohweego makes growing your social accounts feel like a game — and that's exactly what I needed to stay motivated.",
      author: "Julio Aviles",
      position: "Ohweego Tech"
    }
  },
  recell: {
    link: "https://recell.pro",
    slug: "recell",
    title: "Recell",
    client: "Recell",
    category: "Mobile App Development",
    year: "2024",
    duration: "6 months",
    tags: [
      "Web App Development",
      "Node.js",
      "OpenAI",
      "Stripe",
      "React/Next.js",
      "TypeScript",
      "MongoDB",
    ],
    heroImage: `${BUCKET_URL}/casestudies/recellpro-1.png`,
    gallery: [
      `${BUCKET_URL}/casestudies/recellpro-2.png`,
      `${BUCKET_URL}/casestudies/recellpro-3.png`,
      `${BUCKET_URL}/casestudies/recellpro-4.png`,
    ],
    overview:
      "An AI powered SaaS solution for mobile device resellers to launch branded buyback shops with pricing automation, order inspection tools, and Stripe-powered payment flows",
    challenge:
      "We needed to create a scalable platform where users could set up their own branded buyback shops, perform inspections, and offer quotes automatically.",
    solution:
      "We developed a multi-tenant SaaS solution with a super admin dashboard, dynamic pricing models, inspection workflows, and shop customization features.",
    results: [
      "Reduced manual inspection time by 40%",
      "Enabled 60+ custom shops within the first 3 months",
      "Processed over $50,000 in buyback offers"
    ],
    testimonial: {
      quote:
        "RecellPro gave our business a serious edge. We launched our shop in a day and started accepting trade-ins right away.",
      author: "Julio Aviles",
      position: "CEO of RecellPro",
    },
  },
  flyzy: {
    link: "https://godirect.one/",
    slug: "flyzy",
    title: "Flyzy - Mobile App",
    client: "RPM Technologies, India",
    category: "Mobile App Development",
    year: "2025",
    duration: "4 months",
    tags: [
      "Mobile App Development",
      "AWS",
      "Cross Platform",
      "React Native",
      "TypeScript",
      "Node.js",
      "MongoDB",
    ],
    heroImage: `${BUCKET_URL}/casestudies/directone-1.png`,
    gallery: [
      `${BUCKET_URL}/casestudies/directone-2.png`,
      `${BUCKET_URL}/casestudies/directone-3.png`,
      `${BUCKET_URL}/casestudies/directone-4.png`,
    ],
    overview: "An all-in-one travel management app built for enterprise travelers, streamlining the entire corporate travel experience into a single mobile interface.",
    challenge: "Companies needed a way to simplify and centralize travel bookings for employees, without relying on manual coordination or juggling multiple airline platforms.",
    solution: "We built a mobile app that consolidates flight bookings, pricing comparisons, and travel logistics. Companies provide their employees with logins, enabling a seamless, no-hassle travel experience.",
    results: [
      "Reduced employee travel booking time by 60%",
      "Improved travel policy compliance across organizations",
      "10K+ Downloads on Play Store"
    ],
    testimonial: {
      quote: "Hyphen's team was with us every step of the way, from initial setup to ongoing support. They really understood our needs and delivered a solution that works for us.",
      author: "Hansraj Patel",
      position: "Co-Founder, Flyzy"
    }
  },
};
