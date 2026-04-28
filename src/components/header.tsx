import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import MobileNav from "./mobile-nav/mobile-nav";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.startsWith("#") ? href.substring(1) : href.split("#")[1];

    if (location.pathname === "/") {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(`/${href.startsWith("#") ? href : "#" + targetId}`);
    }
  };


  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full py-4 transition-all duration-300 ${scrolled
        ? "bg-background/30 backdrop-blur-md border-b border-white/10 shadow-lg"
        : "bg-transparent"
        }`}
    >
      <div className="container flex items-center justify-between">
        <Link to="/">

          <div className="flex items-center gap-2 font-bold text-xl">
            <img
              src="/logo.svg"
              alt="Hyphens System Logo"
              className="h-fit w-36"
            />
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-8">
            <a
              href="#services"
              onClick={(e) => handleNavClick(e, "#services")}
              className="text-sm font-medium transition-colors hover:text-primary nav-item"
            >
              Services
            </a>
            <a
              href="#about"
              onClick={(e) => handleNavClick(e, "#about")}
              className="text-sm font-medium transition-colors hover:text-primary nav-item"
            >
              About
            </a>
            <a
              href="#work"
              onClick={(e) => handleNavClick(e, "#work")}
              className="text-sm font-medium transition-colors hover:text-primary nav-item"
            >
              Work
            </a>
            {/* <a
              href="#team"
              onClick={(e) => handleNavClick(e, "#team")}
              className="text-sm font-medium transition-colors hover:text-primary nav-item"
            >
              Insights
            </a> */}
          </nav>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="rounded-full bg-white text-background hover:bg-white/90 h-10 px-4 py-2"
          >
            Free Consultation Call
          </a>
        </div>
        <div
          onClick={() => setIsActive(!isActive)}
          className="md:hidden cursor-pointer"
        >
          <Menu className="w-8 h-8" />
        </div>

        <AnimatePresence mode="wait">
          {isActive && <MobileNav setIsActive={setIsActive} />}
        </AnimatePresence>
      </div>
    </header>
  );
}
