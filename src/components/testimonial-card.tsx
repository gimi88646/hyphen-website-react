import { motion } from "framer-motion";

interface TestimonialCardProps {
  quote: string;
  author: string;
  company: string;
}

export function TestimonialCard({
  quote,
  author,
  company,
}: TestimonialCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="service-card h-full relative overflow-hidden rounded-xl p-6">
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
        <p className="text-lg mb-6">{quote}</p>
        <div className="pt-4 flex flex-col items-start">
          <p className="font-semibold">{author}</p>
          <p className="text-sm text-muted-foreground">{company}</p>
        </div>
      </div>
    </motion.div>
  );
}
