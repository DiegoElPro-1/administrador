import { BrowserRouter, Routes, Route } from "react-router-dom";

import Recompensas from "./pages/Recompensas";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import UsersTable from "./admin/UsersTable";
import PointsTable from "./admin/PointsTable";

/* 🔹 NUEVOS IMPORTS */
import Records from "./admin/Records";
import Reports from "./admin/Reports";
import Supermarkets from "./admin/Supermarkets";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* USUARIO */}
        <Route path="/" element={<Recompensas />} />

        {/* ADMIN CON SIDEBAR */}
        <Route path="/admin" element={<AdminLayout />}>

          <Route index element={<Dashboard />} />
          <Route path="usuarios" element={<UsersTable />} />

          {/* 🔹 REEMPLAZO DE SUPERMERCADOS */}
          <Route path="supermercados" element={<Supermarkets />} />

          {/* 🔹 NUEVAS RUTAS */}
          <Route path="registros" element={<Records />} />
          <Route path="reportes" element={<Reports />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}