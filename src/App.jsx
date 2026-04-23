import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import SmoothScroll from "./components/SmoothScroll";

import TaxiBanjar from "./pages/TaxiBanjar";
import JibhiCab from "./pages/JibhiCab";
import TirthanTaxi from "./pages/TirthanTaxi";
import ChandigarhJibhi from "./pages/ChandigarhJibhi";

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>

        <Navbar />
        <WhatsAppButton />

        <Routes>
          <Route path="/" element={<TaxiBanjar />} />
          <Route path="/taxi-in-banjar-himachal" element={<TaxiBanjar />} />
          <Route path="/jibhi-cab-service" element={<JibhiCab />} />
          <Route path="/tirthan-valley-taxi" element={<TirthanTaxi />} />
          <Route path="/chandigarh-to-jibhi-taxi" element={<ChandigarhJibhi />} />
        </Routes>

        <Footer />

      </SmoothScroll>
    </BrowserRouter>
  );
}