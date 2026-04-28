import { useRef, useEffect, JSX } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

const phrase =
  "Our promise is simple: No shortcuts, no fragile builds. Just high-quality software designed to grow with you.";

export function AnimatedText() {
  let refs = useRef<(HTMLSpanElement | null)[]>([]);
  const body = useRef(null);
  const container = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    createAnimation();
  }, []);

  const createAnimation = () => {
    gsap.to(refs.current, {
      scrollTrigger: {
        trigger: container.current,
        scrub: 0.5,
        start: "top bottom-=100",
        end: "top center",
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      ease: "none",
      stagger: 0.05,
    });
  };

  const splitWords = (phrase: string) => {
    let body: JSX.Element[] = [];
    phrase.split(" ").forEach((word, i) => {
      const letters = splitLetters(word);
      body.push(<p key={word + "_" + i}>{letters}</p>);
    });
    return body;
  };

  const splitLetters = (word: string) => {
    let letters: JSX.Element[] = [];
    word.split("").forEach((letter: string, i: number) => {
      letters.push(
        <span
          key={letter + "_" + i}
          ref={(el) => {
            refs.current.push(el);
          }}
          className="opacity-0"
        >
          {letter}
        </span>
      );
    });
    return letters;
  };

  return (
    <main
      ref={container}
      className="mainDiv min-h-[20vh] relative flex items-center justify-center py-8"
    >
      <div className="bodyDiv mx-auto px-4" ref={body}>
        {splitWords(phrase)}
      </div>
    </main>
  );
}
