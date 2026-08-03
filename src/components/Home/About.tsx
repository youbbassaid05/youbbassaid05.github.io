import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import AboutImg from "/profile.jpg";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true, // Only trigger once
    threshold: 0.1, // Percentage of element visibility needed to trigger
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container about-container">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <h2 className="section-title">About Me</h2>
          </motion.div>

          <div className="row about-container">
            <div className="col-lg-6 col-md-12">
              <motion.div variants={itemVariants} className="about-img">
                <img
                  src={AboutImg}
                  alt="Profile Picture"
                  className="img-fluid"
                  loading="lazy"
                />
              </motion.div>
            </div>
            <div className="col-lg-6 col-md-12">
              <motion.div variants={itemVariants} className="about-content">
                <h3>Hi, I'm BASSAID</h3>
                <p>
                  I am an AI Engineer and recent MSc graduate in Intelligent Systems for Knowledge Extraction with a passion for building intelligent solutions that solve real-world problems. My work focuses on computer vision, deep learning, and AI-driven automation, with hands-on experience designing neural network architectures for human behavior analysis and object detection. Alongside AI, I enjoy developing full-stack web and cross-platform mobile applications, allowing me to transform research ideas into practical products. I am always eager to learn, take on challenging projects, and contribute to innovative teams where I can create impactful AI solutions.

                </p>
                <motion.a
                  href="#contact"
                  className="btn btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Me
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
