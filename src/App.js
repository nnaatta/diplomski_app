import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./App.css";
import { AuthProvider } from "./pages/adminPage/context/AuthContext";
import ScrollToTop from "./components/ScrollToTop";

// Admin
import Admin from "./pages/adminPage/Admin";

// Javni sajt
import MyNavbar from "./navbar/NavBar";
import MyFooter from "./footer/Footer";
import Pocetna from "./pages/pocetna/Pocetna";
import OTO from "./pages/oTO/OTO";
import Kontakt from "./pages/kontakt/Kontakt";
import Smjestaj from "./pages/smjestaj/Smjestaj";
import SmjestajDetalji from "./pages/smjestaj/SmjestajDetalji";
import Gastronomija from "./pages/gastronomija/Gastronomija";
import UgostiteljskiObjekti from "./pages/ugostiteljskiObjekti/UgostiteljskiObjekti";
import ZdravstveniTurizam from "./pages/zdravstveniTurizam/ZdravstveniTurizam";
import FloraFauna from "./pages/floraFauna/FloraFauna";
import VjerskiObjekti from "./pages/vjerskiObjekti/VjerskiObjekti";
import OHP from "./pages/oHP/OHP";
import HanPijesakDanas from "./pages/oHP/HanPijesakDanas";
import HPIstorija from "./pages/oHP/HPIstorija";
import AktivniOdmor from "./pages/aktivniOdmor/AktivniOdmor";
import StazaDetalji from "./pages/aktivniOdmor/StazaDetakji";
import LovRibolov from "./pages/lovRibolov/LovIRibolov";
import SportRekreacija from "./pages/sportIRekreacija/SportRekreacija";
import Manifestacije from "./pages/manifestacije/Manifestacije";
import Atrakcije from "./pages/atrakcije/Atrakcije";
import Znamenitosti from "./pages/znamenitosti/Znamenitosti";
import DvoracKaradjordjevica from "./pages/znamenitosti/DvoracKaradjordjevica";
import Blog from "./pages/blog/Blog";
import DetaljiBlog from "./pages/blog/DetaljiBlog";
import Galerija from "./pages/galerija/Galerija";

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <Routes>

          {/* Admin panel — bez navbara i footera */}
          <Route path="/admin" element={<Admin />} />

          {/* Javni sajt — sa navbarom i footerom */}
          <Route
            path="/*"
            element={
              <div className="app-wrapper">
                <MyNavbar />
                <main className="main-content">
                  <Routes>
                    <Route path="/" element={<Pocetna />} />
                    <Route path="/o-to" element={<OTO />} />
                    <Route path="/kontakt" element={<Kontakt />} />
                    <Route path="/smjestaj" element={<Smjestaj />} />
                    <Route path="/smjestaj/:id" element={<SmjestajDetalji />} />
                    <Route path="/gastronomija" element={<Gastronomija />} />
                    <Route path="/ugostiteljski-objekti" element={<UgostiteljskiObjekti />} />
                    <Route path="/zdravstveni-turizam" element={<ZdravstveniTurizam />} />
                    <Route path="/flora-i-fauna" element={<FloraFauna />} />
                    <Route path="/vjerski-objekti" element={<VjerskiObjekti />} />
                    <Route path="/o-han-pijesku" element={<OHP />} />
                    <Route path="/o-han-pijesku/danas" element={<HanPijesakDanas />} />
                    <Route path="/o-han-pijesku/istorija" element={<HPIstorija />} />
                    <Route path="/aktivni-odmor" element={<AktivniOdmor />} />
                    <Route path="/aktivni-odmor/:id" element={<StazaDetalji />} />
                    <Route path="/lov-i-ribolov" element={<LovRibolov />} />
                    <Route path="/sport-i-rekreacija" element={<SportRekreacija />} />
                    <Route path="/manifestacije" element={<Manifestacije />} />
                    <Route path="/atrakcije" element={<Atrakcije />} />
                    <Route path="/znamenitosti" element={<Znamenitosti />} />
                    <Route path="/znamenitosti/dvorac-karadjordjevica" element={<DvoracKaradjordjevica />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:slug" element={<DetaljiBlog />} />
                    <Route path="/galerija" element={<Galerija />} />
                  </Routes>
                </main>
                <MyFooter />
              </div>
            }
          />

        </Routes>
      </AuthProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;