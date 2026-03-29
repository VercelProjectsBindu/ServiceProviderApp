/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Layout } from "./components/Layout";
import { LandingPage } from "./pages/LandingPage";
import { DiscoveryPage } from "./pages/DiscoveryPage";

import { TrackingPage } from "./pages/TrackingPage";
import { ProviderDashboard } from "./pages/ProviderDashboard";
import { ProfilePage } from "./pages/ProfilePage";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/discovery" element={<DiscoveryPage />} />
            <Route path="/activity" element={<TrackingPage />} />

            <Route path="/provider" element={<ProviderDashboard />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </Layout>
        <Toaster position="top-center" />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

