// src/routes/app-router.tsx
import { createBrowserRouter } from "react-router-dom";

import { LoginPage, SignupPage, VerificationPage } from "@/features/auth";
import ApisPage from "@/app/dashboard/api/api-page";
import ApiDetailPage from "@/app/dashboard/api/api-detail-page";
import AuditLogPage from "@/app/dashboard/api/audit-log-page";
import UpdateApiPage from "@/app/dashboard/api/update-api-page";
import BillingPage from "@/app/dashboard/billing-page";
import HomePage from "@/app/dashboard/home-page";
import InvitePage from "@/app/dashboard/invite-page";
import SettingPage from "@/app/dashboard/setting-page";
import InternalErrorPage from "@/app/error/internal-server-error-page";
import NotFoundPage from "@/app/error/not-found-page";
import AboutPage from "@/app/website/about-page";
import HelpPage from "@/app/website/help-page";
import LandingPage from "@/app/website/landing-page";
import PricingPage from "@/app/website/pricing-page";
import ProfilePage from "@/app/profile/profile-page";
import { ROUTES } from "@/constant/route-constant";
import ApiLayout from "@/layout/api-layout";
import AuthLayout from "@/layout/auth-layout";
import DashboardLayout from "@/layout/dashboard-layout";
import WebsiteLayout from "@/layout/website-layout";
// import AuthGuard from "@/guards/auth-guard";

const router = createBrowserRouter([
  {
    element: <WebsiteLayout />,
    children: [
      { path: ROUTES.HOME, element: <LandingPage /> },
      { path: ROUTES.PRICING, element: <PricingPage /> },
      { path: ROUTES.ABOUT, element: <AboutPage /> },
      { path: ROUTES.HELP, element: <HelpPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: ROUTES.LOGIN, element: <LoginPage /> },
      { path: ROUTES.SIGNUP, element: <SignupPage /> },
      { path: ROUTES.VERIFY_OTP, element: <VerificationPage /> },
    ],
  },
  {
    // element: <AuthGuard />,
    path: "/:username",
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: ROUTES.USER_DASHBOARD.OVERVIEW, element: <HomePage /> },
          { path: ROUTES.USER_DASHBOARD.APIS, element: <ApisPage /> },
          {
            path: "apis/:id",
            element: <ApiLayout />,
            children: [
              { path: "", element: <ApiDetailPage /> },
              { path: "update", element: <UpdateApiPage /> },
              { path: "logs", element: <AuditLogPage /> },
            ],
          },
          { path: ROUTES.USER_DASHBOARD.PROFILE, element: <ProfilePage /> },
          { path: ROUTES.USER_DASHBOARD.BILLING, element: <BillingPage /> },
          { path: ROUTES.USER_DASHBOARD.INVITE, element: <InvitePage /> },
          { path: ROUTES.USER_DASHBOARD.SETTINGS, element: <SettingPage /> },
        ],
      },
    ],
  },
  { path: "/500", element: <InternalErrorPage /> },
  { path: "*", element: <NotFoundPage /> },
]);

export default router;
