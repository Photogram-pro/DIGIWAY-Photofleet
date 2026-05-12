import "./index.css";
import { StrictMode } from "react";
import { HomePage } from "./routes/home.tsx";
import { createRoot } from "react-dom/client";
import { PilotPage } from "@/routes/pilot.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import { PilotMission } from "@/components/custom/pilot/pilot-mission.tsx";
import { LoginForm } from "@/components/custom/pilot/login-form.tsx";
import { JoinMissionForm } from "@/components/custom/pilot/join-mission-form.tsx";
import { MissionOverview } from "@/components/custom/mission/mission-overview.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GlobalErrorBoundary } from "./components/custom/errors/GlobalErrorBoundary.tsx";
import { Toaster } from "sonner";
import { MissionReplay } from "./components/custom/mission/mission-replay.tsx";

export const API_URL = import.meta.env.VITE_API_URL;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 1000 * 60 * 5, // 5min (in ms)
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <GlobalErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <Routes>
            <Route path="/" element={<HomePage />}>
              <Route path="mission/:missionId" element={<MissionOverview />} />
              <Route path="mission/:missionId/replay" element={<MissionReplay />} />
            </Route>
            <Route path="pilot" element={<PilotPage />}>
              <Route index element={<PilotMission />} />
              <Route path="join" element={<JoinMissionForm />} />
              <Route path="login" element={<LoginForm />} />
            </Route>
          </Routes>
          <Toaster />
        </QueryClientProvider>
      </GlobalErrorBoundary>
    </BrowserRouter>
  </StrictMode>
);
