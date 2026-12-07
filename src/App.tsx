import db from "./data";

import Projects from "./components/Projects";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./components/About";

function App() {
  return (
    <div className="min-h-screen bg-base-900 text-base-50 font-sans">
      <Header />
      <About />
      <Projects data={db} />
      <Footer />
    </div>
  );
}

export default App;
