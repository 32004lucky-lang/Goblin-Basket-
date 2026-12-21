import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AppProvider } from "./context/AppContext.tsx";
import { SocketProvider } from "./context/SocketContext.tsx";
import ConnectionStatus from "./components/ConnectionStatus.tsx";
import "./lib/axiosRetry.ts";

const normalizeServiceUrl = (raw: string | undefined, fallback: string): string => {
  const cleaned = (raw || "").trim().replace(/^["']|["']$/g, "").replace(/\/+$/, "");
  if (!cleaned) return fallback;
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  return `https://${cleaned}`;
};

export const authService = normalizeServiceUrl(import.meta.env.VITE_AUTH_SERVICE, "http://localhost:5000");
export const restaurantService = normalizeServiceUrl(import.meta.env.VITE_RESTAURANT_SERVICE, "http://localhost:5001");
export const utilsService = normalizeServiceUrl(import.meta.env.VITE_UTILS_SERVICE, "http://localhost:5002");
export const realtimeService = normalizeServiceUrl(import.meta.env.VITE_REALTIME_SERVICE, "http://localhost:5004");
export const riderService = normalizeServiceUrl(import.meta.env.VITE_RIDER_SERVICE, "http://localhost:5005");
export const adminService = normalizeServiceUrl(import.meta.env.VITE_ADMIN_SERVICE, "http://localhost:5006");

// Wake up Render free-tier services after initial render so they don't block critical requests
const services = [authService, restaurantService, utilsService, realtimeService, riderService, adminService];
const warmUpServices = () => {
  services.forEach((url) => {
    fetch(url, { method: "GET", mode: "cors" }).catch(() => {});
  });
};
if (typeof window !== "undefined") {
  setTimeout(warmUpServices, 1500);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProvider>
      <SocketProvider>
        <App />
        <ConnectionStatus />
      </SocketProvider>
    </AppProvider>
  </StrictMode>
);
