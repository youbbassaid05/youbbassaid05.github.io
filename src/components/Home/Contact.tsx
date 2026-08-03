import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm("service_z73xxuh", "template_ogx4hba", e.currentTarget, {
        publicKey: "SOF5pN1NUeggEzI7s",
      })
      .then(
        () => {
          setStatus("success");
          formRef.current?.reset();
          setTimeout(() => setStatus("idle"), 4000);
        },
        (error) => {
          setStatus("error");
          setTimeout(() => setStatus("idle"), 4000);
        },
      );
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contact Me
        </motion.h2>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="title-box-1 pt-4 pt-md-0">
              <h5 className="title-left">Contact Information</h5>
            </div>
            <div className="cont-info">
              <p className="lead">
                If you have any questions or would like to discuss a project,
                please feel free to contact me using the form below.
              </p>
              <ul className="lead">
                <li>
                  <i className="bi bi-geo-alt"></i> Location: Berriane,
                  Ghardaia, Algeria
                </li>
                <li>
                  <i className="bi bi-envelope"></i> Email:
                  youbbassaid5@gmail.com
                </li>
                <li>
                  <i className="bi bi-phone"></i> Phone:
                  +213666376993/+213556704599
                </li>
              </ul>
            </div>

            <motion.div
              className="social-links"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              <a
                href="https://x.com/bassaid_youb"
                className="twitter"
                target="_blank"
                rel="noopener"
                title="Twitter Profile"
              >
                <i className="bi bi-twitter"></i>
              </a>
              <a
                href="https://www.facebook.com/bassaid.youb.98"
                className="facebook"
                target="_blank"
                rel="noopener"
                title="Facebook Profile"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href="https://www.instagram.com/youbbassaid5"
                className="instagram"
                target="_blank"
                rel="noopener"
                title="Instagram Profile"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/youb-bassaid-b9b29619b/"
                className="linkedin"
                target="_blank"
                rel="noopener"
                title="LinkedIn Profile"
              >
                <i className="bi bi-linkedin"></i>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="contact-form"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="title-box-2 pt-4 pt-md-0">
              <h5 className="title-left">Get in Touch</h5>
            </div>
            <form
              ref={formRef}
              role="form"
              className="php-email-form"
              onSubmit={handleSubmit}
            >
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  id="name"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  id="email"
                  placeholder="Your Email"
                  required
                  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  name="subject"
                  id="subject"
                  placeholder="Subject"
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  className="form-control"
                  name="message"
                  rows={5}
                  placeholder="Message"
                  required
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  className="btn btn-primary"
                  type="submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              </div>
              {status === "success" && (
                <div className="alert alert-success text-center mt-3 mb-0">
                  Message sent successfully!
                </div>
              )}
              {status === "error" && (
                <div className="alert alert-danger text-center mt-3 mb-0">
                  Failed to send message. Please try again.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
