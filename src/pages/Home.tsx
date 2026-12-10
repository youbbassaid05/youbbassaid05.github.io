import About from "../components/Home/About";
import Contact from "../components/Home/Contact";
import Hero from "../components/Home/Hero";
import Projects from "../components/Home/Projects";
import Skils from "../components/Home/Skils";
import Testemonials from "../components/Home/Testemonials";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Skils />
      {/* <Testemonials /> */}
      <Contact />
    </>
  );
};
export default Home;
