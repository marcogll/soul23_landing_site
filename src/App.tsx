import { Route, Routes } from "react-router-dom";
import { PT as Home } from "./pages/Home";
import { _4 as ContentShowcase } from "./pages/ContentShowcase";
import { JR as AutomationsPage } from "./pages/AutomationsPage";
import { w4 as PrivacyPage } from "./pages/PrivacyPage";
import { PrivacyEnPage } from "./pages/PrivacyEnPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { E4 as TermsPage } from "./pages/TermsPage";
import { TermsEnPage } from "./pages/TermsEnPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contenido" element={<ContentShowcase />} />
      <Route path="/automatizaciones" element={<AutomationsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/privacidad" element={<PrivacyPage />} />
      <Route path="/privacy" element={<PrivacyEnPage />} />
      <Route path="/terminos" element={<TermsPage />} />
      <Route path="/terms" element={<TermsEnPage />} />
    </Routes>
  );
}
