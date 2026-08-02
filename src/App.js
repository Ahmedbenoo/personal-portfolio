import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { lazy, Suspense } from 'react';
import { NavBar } from "./components/NavBar";
import { Banner } from "./components/Banner";

const Skills = lazy(() =>
  import("./components/Skills").then((module) => ({ default: module.Skills }))
);
const Projects = lazy(() =>
  import("./components/Projects").then((module) => ({ default: module.Projects }))
);
const Contact = lazy(() =>
  import("./components/Contact").then((module) => ({ default: module.Contact }))
);
const Footer = lazy(() =>
  import("./components/Footer").then((module) => ({ default: module.Footer }))
);

const SectionFallback = () => <div className="section-loader" aria-hidden="true" />;

function App() {
  return (
    <div className="App">
      <NavBar />
      <Banner />
      <Suspense fallback={<SectionFallback />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
