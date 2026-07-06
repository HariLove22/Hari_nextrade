import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  useLocation,
} from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { WelcomeIntro } from "@/components/WelcomeIntro";
import { initTilt } from "@/lib/tilt";

import HomePage         from "@/pages/HomePage";
import MarketsPage      from "@/pages/MarketsPage";
import CurrenciesPage   from "@/pages/CurrenciesPage";
import IndicesPage      from "@/pages/IndicesPage";
import CfdsPage         from "@/pages/CfdsPage";
import CommoditiesPage  from "@/pages/CommoditiesPage";
import CryptoPage       from "@/pages/CryptoPage";
import TradingPage      from "@/pages/TradingPage";
import AccountsPage         from "@/pages/AccountsPage";
import AccountDetailPage    from "@/pages/AccountDetailPage";
import ProStandardStpPage   from "@/pages/ProStandardStpPage";
import EcnCommissionFreePage from "@/pages/EcnCommissionFreePage";
import ProlinePremiumPage   from "@/pages/ProlinePremiumPage";
import TryDemoPage          from "@/pages/TryDemoPage";
import CrestPage             from "@/pages/CrestPage";
import EducationPage    from "@/pages/EducationPage";
import ToolsPage        from "@/pages/ToolsPage";
import CompanyPage      from "@/pages/CompanyPage";
import SupportPage      from "@/pages/SupportPage";
import OpenAccountPage  from "@/pages/OpenAccountPage";
import PartnershipPage  from "@/pages/PartnershipPage";
import LegalPage        from "@/pages/LegalPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  // Global 3D touch/tilt effect for all `.liquid-glass` cards. Re-scan on route change.
  useEffect(() => {
    const cleanup = initTilt();
    return cleanup;
  }, [pathname]);

  return (
    <div
      className="text-foreground min-h-screen"
      style={{
        backgroundColor: "#EFEAFB",
        backgroundImage: [
          "linear-gradient(rgba(124,58,237,0.05) 1px, transparent 1px)",
          "linear-gradient(90deg, rgba(124,58,237,0.05) 1px, transparent 1px)",
          "radial-gradient(1100px 600px at 82% -8%, #FBFAFE 0%, transparent 58%)",
          "linear-gradient(135deg, #ECE6FB 0%, #F3EEFC 45%, #E7E0F8 100%)",
        ].join(","),
        backgroundSize: "56px 56px, 56px 56px, 100% 100%, 100% 100%",
      }}
    >
      <WelcomeIntro />
      <Navbar />
      <ScrollToTop />
      <main className={isHome ? "" : "pt-24"}>
        <Outlet />
      </main>
      <WhatsAppFloat />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/"                         element={<HomePage />} />
          <Route path="/platform"                 element={<TradingPage />} />
          <Route path="/markets"                  element={<MarketsPage />} />
          <Route path="/markets/currencies"       element={<CurrenciesPage />} />
          <Route path="/markets/indices"          element={<IndicesPage />} />
          <Route path="/markets/cfds"             element={<CfdsPage />} />
          <Route path="/markets/commodities"      element={<CommoditiesPage />} />
          <Route path="/markets/crypto"           element={<CryptoPage />} />
          <Route path="/accounts"                          element={<AccountsPage />} />
          <Route path="/accounts/pro-standard-stp"         element={<ProStandardStpPage />} />
          <Route path="/accounts/ecn-commission-free"      element={<EcnCommissionFreePage />} />
          <Route path="/accounts/proline-premium"          element={<ProlinePremiumPage />} />
          <Route path="/accounts/demo"                     element={<TryDemoPage />} />
          <Route path="/accounts/crest"                    element={<CrestPage />} />
          <Route path="/accounts/:slug"                    element={<AccountDetailPage />} />
          <Route path="/education"                element={<EducationPage />} />
          <Route path="/tools"                    element={<ToolsPage />} />
          <Route path="/about"                    element={<CompanyPage />} />
          <Route path="/contact"                  element={<SupportPage />} />
          <Route path="/partnership"              element={<PartnershipPage />} />
          <Route path="/open-account"             element={<OpenAccountPage />} />
          <Route path="/:slug"                    element={<LegalPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
