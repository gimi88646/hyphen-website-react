import { useState } from "react";
import styles from "./style.module.css";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { menuSlide } from "@/lib/anim";
import { X } from "lucide-react";
import { Curve } from "./curve";
import { Footer } from "./footer";

const navItems = [
  {
    title: "Services",
    href: "#services",
  },
  {
    title: "About",
    href: "#about",
  },
  {
    title: "Work",
    href: "#work",
  },
  // {
  //   title: "Insights  ",
  //   href: "/",
  // },
];

export default function MobileNav({
  setIsActive,
}: {
  setIsActive: (isActive: boolean) => void;
}) {
  const location = useLocation();
  const pathname = location.pathname;
  const [selectedIndicator, setSelectedIndicator] = useState(pathname);

  return (
    <motion.div
      variants={menuSlide}
      initial="initial"
      animate="enter"
      exit="exit"
      className={styles.menu}
    >
      <div className={styles.body}>
        <div
          onClick={() => setIsActive(false)}
          className="absolute top-3 right-5 cursor-pointer"
        >
          <X size={48} />
        </div>

        <div
          onMouseLeave={() => {
            setSelectedIndicator(pathname);
          }}
          className={styles.nav}
        >
          <div className={styles.header}>
            <p>Navigation</p>
          </div>
          {navItems.map((data, index) => {
            return (
              <a
                key={index}
                href={data.href}
                onClick={() => {
                  setSelectedIndicator(data.href);
                  setIsActive(false);
                }}
                className={selectedIndicator === data.href ? styles.active : ""}
              >
                {data.title}
              </a>
            );
          })}
        </div>
        <Footer />
      </div>
      <Curve />
    </motion.div>
  );
}
