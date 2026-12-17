import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ChatBubble } from "./components/ChatBubble";
import Home from "./pages/Home";
import Visa from "./pages/Visa";
import Countries from "./pages/Countries";
import CountryPage from "./pages/CountryPage";
import Eligibility from "./pages/Eligibility";
import Services from "./pages/Services";
import Track from "./pages/Track";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Apply from "./pages/Apply";
import Simple from "./pages/Simple";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/visa" element={<Visa />} />
          <Route path="/countries" element={<Countries />} />
          <Route path="/countries/:slug" element={<CountryPage />} />
          <Route path="/eligibility" element={<Eligibility />} />
          <Route path="/services" element={<Services />} />
          <Route path="/track" element={<Track />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/admin" element={<Simple title="Admin" text="The admin area will connect to your backend. Nothing to see here yet." />} />
          <Route path="*" element={<Simple title="Page not found" text="That page doesn't exist. Try the destinations list instead." />} />
        </Routes>
      </main>
      <Footer />
      <ChatBubble />
    </>
  );
}
