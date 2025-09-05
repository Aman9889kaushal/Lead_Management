
import { useEffect, useSyncExternalStore } from "react";
import LeadsList from "./pages/LeadsList";
import LeadsManagement from "./pages/LeadsManagement";
import Sidebar from "./components/Sidebar";

function useHashLocation() {
  const subscribe = (cb) => {
    window.addEventListener("hashchange", cb);
    return () => window.removeEventListener("hashchange", cb);
  };
  const getSnapshot = () => window.location.hash || "#/leads";
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export default function App() {
  const hash = useHashLocation();
  let Page = hash === "#/leads-management" ? LeadsManagement : LeadsList;

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />
      <main className="flex-1">
        <Page />
      </main>
    </div>
  );
}
