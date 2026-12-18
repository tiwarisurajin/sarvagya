import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { AppShell } from "./components/shell/AppShell";
import { Dashboard } from "./pages/Dashboard";
import { Businesses } from "./pages/Businesses";
import { BusinessDetail } from "./pages/BusinessDetail";
import { ModulePlaceholder } from "./pages/ModulePlaceholder";
import { FindClients } from "./pages/FindClients";
import { OutreachQueue } from "./pages/OutreachQueue";
import { Login, Signup, ForgotPassword, ResetPassword } from "./pages/Auth";
import { Profile, PublicProfile } from "./pages/Profile";
import { ActiveClients } from "./pages/ActiveClients";
import { ClientDetail } from "./pages/ClientDetail";
import { Projects } from "./pages/Projects";
import { Services } from "./pages/Services";
import { Invoices } from "./pages/Invoices";
import { isLoggedIn } from "./services/authMock";

const MODULES: { path: string; title: string }[] = [
  { path: "/requests", title: "Client Requests" },
  { path: "/requirements", title: "Requirements" },
  { path: "/deliverables", title: "Deliverables" },
  { path: "/tasks", title: "Tasks" },
  { path: "/calendar", title: "Calendar" },
  { path: "/time", title: "Time" },
  { path: "/communications", title: "Email & Communications" },
  { path: "/finance", title: "Finance" },
  { path: "/payments", title: "Payments" },
  { path: "/expenses", title: "Expenses" },
  { path: "/analytics", title: "Analytics" },
  { path: "/automation", title: "Automation" },
  { path: "/ai", title: "AI Assistant" },
  { path: "/documents", title: "Documents" },
  { path: "/integrations", title: "Integrations" },
  { path: "/settings", title: "Settings" },
];

// Dashboard ("/") is intentionally left OUT of this guard — it's the public
// landing view. Every other route still requires a session.
function Protected({ children }: { children: ReactNode }) {
  return isLoggedIn() ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/u/:username" element={<PublicProfile />} />
        <Route element={<AppShell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="/businesses" element={<Protected><Businesses /></Protected>} />
          <Route path="/businesses/:id" element={<Protected><BusinessDetail /></Protected>} />
          <Route path="/potential-clients" element={<Protected><Businesses /></Protected>} />
          <Route path="/negotiations" element={<Protected><Businesses /></Protected>} />
          <Route path="/past-clients" element={<Protected><Businesses /></Protected>} />
          <Route path="/inactive-businesses" element={<Protected><Businesses /></Protected>} />
          <Route path="/find-clients" element={<Protected><FindClients /></Protected>} />
          <Route path="/make-calls" element={<Protected><OutreachQueue /></Protected>} />
          <Route path="/send-emails" element={<Protected><OutreachQueue /></Protected>} />
          <Route path="/whatsapp" element={<Protected><OutreachQueue /></Protected>} />
          <Route path="/linkedin" element={<Protected><OutreachQueue /></Protected>} />
          <Route path="/clients" element={<Protected><ActiveClients /></Protected>} />
          <Route path="/clients/:id" element={<Protected><ClientDetail /></Protected>} />
          <Route path="/projects" element={<Protected><Projects /></Protected>} />
          <Route path="/services" element={<Protected><Services /></Protected>} />
          <Route path="/invoices" element={<Protected><Invoices /></Protected>} />
          {MODULES.map((m) => (
            <Route key={m.path} path={`${m.path}/*`} element={<Protected><ModulePlaceholder title={m.title} /></Protected>} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
