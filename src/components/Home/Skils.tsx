import { motion } from "framer-motion";

const Skils = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Skills
        </motion.h2>

        <div className="row">
          {[
            {
              title: "Python & Data",
              icon: "bi-filetype-py",
              skills: ["Python", "NumPy", "Pandas", "Matplotlib"],
            },
            {
              title: "Deep Learning",
              icon: "bi-cpu",
              skills: ["TensorFlow", "PyTorch", "Keras", "Neural Networks"],
            },
            {
              title: "Computer Vision",
              icon: "bi-eye",
              skills: ["OpenCV", "YOLO", "MediaPipe", "Pose Estimation"],
            },
            {
              title: "AI Automation",
              icon: "bi-gear-wide-connected",
              skills: ["Pipelines", "Scripting", "APIs", "Workflow Automation"],
            },
            {
              title: "Frontend",
              icon: "bi-laptop",
              skills: ["React", "CSS3", "Next.js", "Bootstrap"],
            },
            {
              title: "Backend",
              icon: "bi-server",
              skills: ["PHP", "MySQL", "Laravel", "Node.js"],
            },
          ].map((category, index) => (
            <motion.div
              className="col-md-4 skill-category"
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="skill-card">
                <h3>
                  <i className={`bi ${category.icon}`}></i> {category.title}
                </h3>
                <ul>
                  {category.skills.map((skill) => (
                    <li key={skill}>
                      <i className="bi bi-check-circle"></i> {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skils;
