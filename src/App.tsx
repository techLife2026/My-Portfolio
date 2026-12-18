import Header from "../src/component/Header";
// import Card from "../src/component/static/Card";
import Footer from "./component/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Hero from "./pages/Hero";
import Card from "./pages/Card";
import Project from "./pages/Project";
import Skill from "./pages/Skill";
function App() {
  return (
    <div>
      <Header />
      <Hero />
      {/* <Card/> */}
      <About />
      <Skill />
      <Project />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
