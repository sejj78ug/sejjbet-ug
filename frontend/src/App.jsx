import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import RegistrationPage from "./pages/RegistrationPage";
import LoginPage from "./pages/LoginPage";
import ClientsPage from "./pages/ClientsPage";
import WithdrawPage from "./pages/WithdrawPage";
import DepositPage from "./pages/DepositPage";
import AdminDashboard from "./admindashboard/AdminDashboard";
import AdminLogin from "./admindashboard/AdminLogin";

// ✅ Import new profile pages
import ChangePassword from "./clientsprofile/profile/ChangePassword";
import SelfExecution from "./clientsprofile/profile/SelfExecution";
import About from "./clientsprofile/more/About";
import Terms from "./clientsprofile/more/Terms";
import Privacy from "./clientsprofile/more/Privacy";
import FAQs from "./clientsprofile/more/FAQs";
import ContactSupport from "./clientsprofile/more/ContactSupport";
import PromoAlerts from "./clientsprofile/more/PromoAlerts";
import SystemMessages from "./clientsprofile/more/SystemMessages";
import ActiveBets from "./clientsprofile/more/ActiveBets";
import BetHistory from "./clientsprofile/more/BetHistory";
import Transactions from "./clientsprofile/more/Transactions";
import Summary from "./clientsprofile/more/Summary";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/join" element={<RegistrationPage />} />
        <Route path="/loginpage" element={<LoginPage />} />
        <Route path="/clientspage" element={<ClientsPage />} />
        <Route path="/withdraw" element={<WithdrawPage />} />
        <Route path="/deposit" element={<DepositPage />} />

        {/* Profile Routes */}
        <Route path="/clientsprofile/profile/change-password" element={<ChangePassword />} />
        <Route path="/clientsprofile/profile/self-execution" element={<SelfExecution />} />
        <Route path="/clientsprofile/more/about" element={<About />} />
        <Route path="/clientsprofile/more/terms" element={<Terms />} />
        <Route path="/clientsprofile/more/privacy" element={<Privacy />} />
        <Route path="/clientsprofile/help/faqs" element={<FAQs />} />
        <Route path="/clientsprofile/more/contact-support" element={<ContactSupport />} />
        <Route path="/clientsprofile/notifications/promo-alerts" element={<PromoAlerts />} />
        <Route path="/clientsprofile/notifications/system-messages" element={<SystemMessages />} />
        <Route path="/clientsprofile/bets/active-bets" element={<ActiveBets />} />
        <Route path="/clientsprofile/bets/bet-history" element={<BetHistory />} />
        <Route path="/clientsprofile/statement/transactions" element={<Transactions />} />
        <Route path="/clientsprofile/statement/summary" element={<Summary />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admindashboard" element={<Navigate to="/admin" />} />
        <Route path="/admin/login" element={<AdminLogin />} /> {/* ✅ Added route */}
      </Routes>
    </Router>
  );
}