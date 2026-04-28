import { motion } from "framer-motion";

export function Curve() {
  const initialPath = `M100 0 L200 0 L200 ${window.innerHeight} L100 ${window.innerHeight
    } Q-100 ${window.innerHeight / 2} 100 0`;
  const targetPath = `M100 0 L200 0 L200 ${window.innerHeight} L100 ${window.innerHeight
    } Q100 ${window.innerHeight / 2} 100 0`;

  const easing: [number, number, number, number] = [0.76, 0, 0.24, 1];

  const curve = {
    initial: { d: initialPath },
    enter: {
      d: targetPath,
      transition: { duration: 1, ease: easing },
    },
    exit: {
      d: initialPath,
      transition: { duration: 0.8, ease: easing },
    },
  };

  // const curve = {
  //   initial: {
  //     d: initialPath,
  //   },
  //   enter: {
  //     d: targetPath,
  //     transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
  //   },
  //   exit: {
  //     d: initialPath,
  //     transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
  //   },
  // };

  return (
    <svg className="svgCurve">
      <motion.path
        variants={curve}
        initial="initial"
        animate="enter"
        exit="exit"
      ></motion.path>
    </svg>
  );
}
