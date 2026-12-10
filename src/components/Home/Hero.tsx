import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { motion } from "framer-motion";

const Hero = () => {
  const typedRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (typedRef.current) {
      const typed = new Typed(typedRef.current, {
        strings: ["AI Engineer", "Full Stack Developer", "Designer"],
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
      });

      return () => {
        typed.destroy();
      };
    }
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="overlay-itro"></div>
      <div className="overlay"></div>
      <div className="container text-center hero-content">
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Welcome to My Portfolio
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <span ref={typedRef} className="typed"></span>
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <a href="#contact" className="btn btn-primary m-2">
            Contact Me
          </a>
          <a
            href="/Youb_Bassaid-CV.pdf"
            download="Youb_Bassaid-CV.pdf"
            className="btn btn-outline-primary m-2"
          >
            Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
