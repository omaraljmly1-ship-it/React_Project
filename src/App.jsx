import { BrowserRouter, Route, Routes } from "react-router";
import About from "./componant/About/About.jsx";
import Portfolio from "./componant/Portfolio/Protfolio.jsx";
import Contact from "./componant/Contact/Contact.jsx";
import Home from "./componant/Home/Home.jsx";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Portfolio" element={<Portfolio />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
