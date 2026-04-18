import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginWithNricFin from './pages/LoginWithNricFin'
import SingpassLogin from './pages/SingpassLogin'
import SingpassDataConsent from './pages/SingpassDataConsent'
import SingpassCreatePassword from './pages/SingpassCreatePassword'
import CreateAccountWithNric11 from './pages/CreateAccountWithNric11'
import OnboardingWelcome from './pages/OnboardingWelcome'
import Dashboard from './pages/Dashboard'
import FirstTimeUserDashboard from './pages/FirstTimeUserDashboard'
import Policies from './pages/Policies'
import PoliciesFilterTravelHome from './pages/PoliciesFilterTravelHome'
import PoliciesInForce from './pages/PoliciesInForce'
import PoliciesIndividualPage from './pages/PoliciesIndividualPage'
import Claims from './pages/Claims'
import SubmitNewClaim1 from './pages/SubmitNewClaim1'
import SuccessfulClaimPage from './pages/SuccessfulClaimPage'
import Partnership from './pages/Partnership'
import AccountSettings from './pages/AccountSettings'
import Faq from './pages/Faq'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login-with-nric-fin" element={<LoginWithNricFin />} />
        <Route path="/singpass-login" element={<SingpassLogin />} />
        <Route path="/singpass-data-consent" element={<SingpassDataConsent />} />
        <Route path="/singpass-create-password" element={<SingpassCreatePassword />} />
        <Route path="/create-account-with-nric" element={<CreateAccountWithNric11 />} />

        {/* Onboarding */}
        <Route path="/onboarding-welcome" element={<OnboardingWelcome />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/first-time-dashboard" element={<FirstTimeUserDashboard />} />

        {/* Policies */}
        <Route path="/policies" element={<Policies />} />
        <Route path="/policies-filter-travel-home" element={<PoliciesFilterTravelHome />} />
        <Route path="/policies-in-force" element={<PoliciesInForce />} />
        <Route path="/policies-individual-page" element={<PoliciesIndividualPage />} />

        {/* Claims */}
        <Route path="/claims" element={<Claims />} />
        <Route path="/submit-new-claim-1" element={<SubmitNewClaim1 />} />
        <Route path="/successful-claim-page" element={<SuccessfulClaimPage />} />

        {/* Rewards */}
        <Route path="/rewards" element={<Partnership />} />

        {/* Account */}
        <Route path="/account-settings" element={<AccountSettings />} />

        {/* FAQ */}
        <Route path="/faq" element={<Faq />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
