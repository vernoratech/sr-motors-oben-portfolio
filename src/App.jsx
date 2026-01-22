import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import RorrEZSigma from "./pages/RorrEZSigma";
import WhyElectric from "./pages/WhyElectric";
import Ownership from "./pages/Ownership";
import Contact from "./pages/Contact";
import ElectricScooters from "./pages/ElectricScooters";

// Components
import CookieConsent from "./components/ui/CookieConsent";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <CookieConsent />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/rorr-ez-sigma" element={<RorrEZSigma />} />
        <Route path="/why-electric" element={<WhyElectric />} />
        <Route path="/ownership" element={<Ownership />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/electric-scooters" element={<ElectricScooters />} />
      </Routes>
    </Router>
  );
}

export default App;
