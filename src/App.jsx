import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Campaigns from './pages/Campaigns';
import Gallery from './pages/Gallery';
import Documents from './pages/Documents';
import Contact from './pages/Contact';
import Membership from './pages/Membership';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import RefundPolicy from './pages/RefundPolicy';
import CampaignDetail from './pages/CampaignDetail';
import Login from './pages/Login';
import LoginVerify from './pages/LoginVerify';
import Dashboard from './pages/Dashboard';
import DonationSummary from './pages/DonationSummary';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="campaigns/:slug" element={<CampaignDetail />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="documents" element={<Documents />} />
        <Route path="contact" element={<Contact />} />
        <Route path="membership" element={<Membership />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="refund-policy" element={<RefundPolicy />} />
        <Route path="login" element={<Login />} />
        <Route path="login/verify" element={<LoginVerify />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="donate" element={<DonationSummary />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
