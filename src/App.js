import React from "react";
import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import AppLayout from "./components/AppLayout";
import PageNotFound from "./components/PageNotFound";
import Home from "./pages/Home";
import About from "./pages/About";
import Leadership from "./pages/Leadership";
import Initiatives from "./pages/Initiatives";
import Impact from "./pages/Impact";
import Publications from "./pages/Publications";
import Media from "./pages/Media";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/leadership" element={<Leadership />} />
            <Route path="/initiatives" element={<Initiatives />} />
            <Route path="/impact" element={<Impact />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/media" element={<Media />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />

            {/* Legacy route redirects so existing links remain functional */}
            <Route path="/Niruvanar" element={<Navigate to="/about" replace />} />
            <Route path="/Nirvagam" element={<Navigate to="/initiatives#trust" replace />} />
            <Route path="/Pengal-Amaipu" element={<Navigate to="/initiatives#thavaputhalvi" replace />} />
            <Route path="/Ithazhgal" element={<Navigate to="/media#magazine" replace />} />
            <Route path="/Aasiriyar-Kuzhu" element={<Navigate to="/media#editorial-board" replace />} />
            <Route path="/Nigalvugal" element={<Navigate to="/gallery" replace />} />
            <Route path="/Publication" element={<Navigate to="/publications" replace />} />
            <Route path="/Contact" element={<Navigate to="/contact" replace />} />

            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
