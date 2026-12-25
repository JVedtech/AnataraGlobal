import { Route, Switch, useLocation } from 'wouter'
import { Suspense, lazy, useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import LoadingScreen from './components/layout/LoadingScreen'
import About from './pages/About'
import ContactSection from './components/about/ContactSection'
import DashboardLayout, { founderNav, msmeNav, adminNav } from './components/dashboard/DashboardLayout'
import ProtectedRoute from './components/auth/ProtectedRoute'
import { useAuth } from './lib/auth-context'

// Secondary public pages (lazy-loaded)
const Services = lazy(() => import('./pages/Services'))
const Solutions = lazy(() => import('./pages/Solutions'))
const TargetAudience = lazy(() => import('./pages/TargetAudience'))
const Ecosystem = lazy(() => import('./pages/Ecosystem'))
const Differentiator = lazy(() => import('./pages/Differentiator'))
const CoreValues = lazy(() => import('./pages/CoreValues'))
const KnowledgeHub = lazy(() => import('./pages/KnowledgeHub'))
const Blogs = lazy(() => import('./pages/Blogs'))
const BlogDetail = lazy(() => import('./pages/BlogDetail'))
const Contact = lazy(() => import('./pages/Contact'))

// Auth pages (lazy-loaded)
const Login = lazy(() => import('./pages/auth/Login'))
const Register = lazy(() => import('./pages/auth/Register'))
const VerifyOTP = lazy(() => import('./pages/auth/VerifyOTP'))
const VerifyEmail = lazy(() => import('./pages/auth/VerifyEmail'))
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'))
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword'))
const MfaSetup = lazy(() => import('./pages/auth/MfaSetup'))
const MfaVerify = lazy(() => import('./pages/auth/MfaVerify'))
const DeviceManagement = lazy(() => import('./pages/auth/DeviceManagement'))
const SessionManagement = lazy(() => import('./pages/auth/SessionManagement'))
const OAuthCallback = lazy(() => import('./pages/auth/OAuthCallback'))

// Dashboard pages (lazy-loaded)
const DashboardHome = lazy(() => import('./pages/dashboard/founder/DashboardHome'))
const ProfilePage = lazy(() => import('./pages/dashboard/founder/ProfilePage'))
const StartupPage = lazy(() => import('./pages/dashboard/founder/StartupPage'))
const TeamPage = lazy(() => import('./pages/dashboard/founder/TeamPage'))
const DocumentsPage = lazy(() => import('./pages/dashboard/founder/DocumentsPage'))
const KYCPage = lazy(() => import('./pages/dashboard/founder/KYCPage'))
const VentureReadiness = lazy(() => import('./pages/dashboard/founder/VentureReadiness'))
const Advisors = lazy(() => import('./pages/dashboard/founder/Advisors'))
const AdvisorDetail = lazy(() => import('./pages/dashboard/founder/AdvisorDetail'))
const MySessions = lazy(() => import('./pages/dashboard/founder/MySessions'))
const FundraisingDashboard = lazy(() => import('./pages/dashboard/founder/FundraisingDashboard'))
const FundraisingRounds = lazy(() => import('./pages/dashboard/founder/FundraisingRounds'))
const InvestorPipeline = lazy(() => import('./pages/dashboard/founder/InvestorPipeline'))
const InvestorContacts = lazy(() => import('./pages/dashboard/founder/InvestorContacts'))
const InvestorContactDetail = lazy(() => import('./pages/dashboard/founder/InvestorContactDetail'))
const EventsList = lazy(() => import('./pages/dashboard/events/EventsList'))
const EventDetail = lazy(() => import('./pages/dashboard/events/EventDetail'))
const MyEvents = lazy(() => import('./pages/dashboard/events/MyEvents'))
const KnowledgeHubDashboard = lazy(() => import('./pages/dashboard/knowledge/KnowledgeHubDashboard'))
const TasksPage = lazy(() => import('./pages/dashboard/tasks/TasksPage'))
const LeadsPage = lazy(() => import('./pages/dashboard/crm/LeadsPage'))
const LeadDetail = lazy(() => import('./pages/dashboard/crm/LeadDetail'))
const PartnersList = lazy(() => import('./pages/dashboard/partners/PartnersList'))
const PartnerDetail = lazy(() => import('./pages/dashboard/partners/PartnerDetail'))
const CapitalProviders = lazy(() => import('./pages/dashboard/capital/CapitalProviders'))
const CapitalRequests = lazy(() => import('./pages/dashboard/capital/CapitalRequests'))
const PaymentsPage = lazy(() => import('./pages/dashboard/payments/PaymentsPage'))
const AnalyticsPage = lazy(() => import('./pages/dashboard/analytics/AnalyticsPage'))
const MsmeDashboardHome = lazy(() => import('./pages/dashboard/msme/DashboardHome'))
const MsmeBusinessDetails = lazy(() => import('./pages/dashboard/msme/BusinessDetails'))
const MsmeFinancialHealth = lazy(() => import('./pages/dashboard/msme/FinancialHealth'))
const MsmeCompliance = lazy(() => import('./pages/dashboard/msme/Compliance'))
const MsmeEmployeesExport = lazy(() => import('./pages/dashboard/msme/EmployeesExport'))
const MsmeDocumentsPage = lazy(() => import('./pages/dashboard/msme/DocumentsPage'))
const AdminDashboard = lazy(() => import('./pages/dashboard/admin/AdminDashboard'))
const AdminUsers = lazy(() => import('./pages/dashboard/admin/AdminUsers'))
const AdminSettings = lazy(() => import('./pages/dashboard/admin/AdminSettings'))
const NotificationList = lazy(() => import('./pages/dashboard/notifications/NotificationList'))
const NotificationPreferences = lazy(() => import('./pages/dashboard/notifications/NotificationPreferences'))

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4 py-16">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#31274F]/20 border-t-[#FD7C06]" aria-label="Loading page" />
    </div>
  )
}

function NavbarWithAuth() {
  const { isAuthenticated } = useAuth()
  return <Navbar isAuthenticated={isAuthenticated} />
}

export default function App() {
  const [location] = useLocation()
  const isDashboard = location.startsWith('/dashboard')

  useEffect(() => {
    try { history.scrollRestoration = 'manual' } catch { /* noop */ }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [location])

  if (isDashboard) {
    return (
      <Suspense fallback={<RouteFallback />}>
      <Switch>
        <Route path="/dashboard/founder">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <DashboardHome />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/profile">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <ProfilePage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/startup">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <StartupPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/team">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <TeamPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/documents">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <DocumentsPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/kyc">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <KYCPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/venture-readiness">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <VentureReadiness />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/advisors">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <Advisors />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/advisors/:id">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <AdvisorDetail />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/sessions">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <MySessions />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/fundraising">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <FundraisingDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/fundraising/rounds">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <FundraisingRounds />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/fundraising/investors">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <InvestorPipeline />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/investor-crm">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <InvestorContacts />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/founder/investor-crm/:id">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <InvestorContactDetail />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/events">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <EventsList />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/events/my-events">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <MyEvents />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/events/:id">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <EventDetail />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/knowledge">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <KnowledgeHubDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/tasks">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <TasksPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/crm">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <LeadsPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/crm/:id">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <LeadDetail />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/partners">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <PartnersList />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/partners/:id">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <PartnerDetail />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/capital">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <CapitalProviders />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/capital/requests">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <CapitalRequests />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/payments">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <PaymentsPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/analytics">
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <AnalyticsPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/msme">
          <ProtectedRoute>
            <DashboardLayout navItems={msmeNav}>
              <MsmeDashboardHome />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/msme/business">
          <ProtectedRoute>
            <DashboardLayout navItems={msmeNav}>
              <MsmeBusinessDetails />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/msme/financial-health">
          <ProtectedRoute>
            <DashboardLayout navItems={msmeNav}>
              <MsmeFinancialHealth />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/msme/compliance">
          <ProtectedRoute>
            <DashboardLayout navItems={msmeNav}>
              <MsmeCompliance />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/msme/employees">
          <ProtectedRoute>
            <DashboardLayout navItems={msmeNav}>
              <MsmeEmployeesExport />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/msme/documents">
          <ProtectedRoute>
            <DashboardLayout navItems={msmeNav}>
              <MsmeDocumentsPage />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/admin">
          <ProtectedRoute>
            <DashboardLayout navItems={adminNav}>
              <AdminDashboard />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/admin/users">
          <ProtectedRoute>
            <DashboardLayout navItems={adminNav}>
              <AdminUsers />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/admin/settings">
          <ProtectedRoute>
            <DashboardLayout navItems={adminNav}>
              <AdminSettings />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/notifications">
          <ProtectedRoute>
            <DashboardLayout navItems={[]}>
              <NotificationList />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/dashboard/notifications/preferences">
          <ProtectedRoute>
            <DashboardLayout navItems={[]}>
              <NotificationPreferences />
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
        <Route>
          <ProtectedRoute>
            <DashboardLayout navItems={founderNav}>
              <div className="flex flex-col items-center justify-center py-24 text-center px-4">
                <h1 className="text-3xl font-black text-deep-navy">Page not found</h1>
                <p className="mt-2 text-sm text-medium-gray">This dashboard route does not exist or has moved.</p>
                <a href="/dashboard/founder" className="mt-6 rounded-xl bg-deep-navy px-5 py-2.5 text-xs font-bold text-white">
                  Back to Dashboard
                </a>
              </div>
            </DashboardLayout>
          </ProtectedRoute>
        </Route>
      </Switch>
      </Suspense>
    )
  }

  return (
    <LoadingScreen>
      <div className="flex min-h-screen flex-col">
        <NavbarWithAuth />
        <main className="flex-1">
          <Suspense fallback={<RouteFallback />}>
          <Switch>
            <Route path="/" component={About} />
            <Route path="/about" component={About} />
            <Route path="/services" component={Services} />
            <Route path="/solutions" component={Solutions} />
            <Route path="/target-audience" component={TargetAudience} />
            <Route path="/ecosystem" component={Ecosystem} />
            <Route path="/differentiator" component={Differentiator} />
            <Route path="/core-values" component={CoreValues} />
            <Route path="/knowledge" component={KnowledgeHub} />
            <Route path="/knowledge-hub" component={KnowledgeHub} />
            <Route path="/blog" component={Blogs} />
            <Route path="/blog/:slug" component={BlogDetail} />
            <Route path="/blogs" component={Blogs} />
            <Route path="/blogs/:slug" component={BlogDetail} />
            <Route path="/knowledge/blogs" component={Blogs} />
            <Route path="/contact" component={Contact} />
            <Route path="/login" component={Login} />
            <Route path="/register" component={Register} />
            <Route path="/verify-otp" component={VerifyOTP} />
            <Route path="/verify-email" component={VerifyEmail} />
            <Route path="/forgot-password" component={ForgotPassword} />
            <Route path="/reset-password" component={ResetPassword} />
            <Route path="/mfa/setup" component={MfaSetup} />
            <Route path="/mfa/verify" component={MfaVerify} />
            <Route path="/devices" component={DeviceManagement} />
            <Route path="/sessions" component={SessionManagement} />
            <Route path="/auth/callback" component={OAuthCallback} />
            <Route>
              <section className="min-h-[70vh] flex items-center justify-center pt-28 pb-20 px-4" style={{ backgroundColor: '#FFF8F2' }}>
                <div className="max-w-lg w-full text-center rounded-3xl border bg-white p-10 shadow-md" style={{ borderColor: 'rgba(49,39,79,0.12)' }}>
                  <p className="text-xs font-black uppercase tracking-widest" style={{ color: '#FD7C06' }}>404 · Not Found</p>
                  <h1 className="mt-2 text-3xl font-black" style={{ color: '#31274F' }}>Page not found</h1>
                  <p className="mt-3 text-sm text-black/65">
                    The page you requested does not exist or may have been moved.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a href="/" className="rounded-xl px-5 py-2.5 text-xs font-bold text-white" style={{ backgroundColor: '#31274F' }}>
                      Go Home
                    </a>
                    <a href="/contact" className="rounded-xl border px-5 py-2.5 text-xs font-bold" style={{ borderColor: 'rgba(49,39,79,0.2)', color: '#31274F' }}>
                      Strategy Assessment
                    </a>
                  </div>
                </div>
              </section>
            </Route>
          </Switch>
          </Suspense>
        </main>
        {(location === '/' || location === '/about' || location === '/knowledge' || location === '/knowledge-hub') && <ContactSection />}
        <Footer />
      </div>
    </LoadingScreen>
  )
}
