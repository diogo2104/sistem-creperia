import { Navigate, Outlet } from "react-router";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  // This only controls navigation within the public demo; it is not authorization.
  if (sessionStorage.getItem("creperia-demo") !== "true") {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <p role="status" className="bg-amber-100 px-4 py-2 text-sm text-amber-900">
          Demonstração — dados simulados. Não utilize informações reais.
        </p>
        <Outlet />
      </main>
    </div>
  );
}
