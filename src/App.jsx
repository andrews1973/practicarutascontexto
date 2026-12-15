import { Route, Routes, Navigate } from "react-router";
import "./App.css";
import { LoginPage } from "./auth/pages/LoginPage";
import { HomePage } from "./public/pages/HomePage";
import { ProductsPages } from "./public/pages/ProductsPages";
import { OffersPage } from "./public/pages/OffersPage";
import { FeaturePage } from "./public/pages/FeaturePage";
import { DashboardPage } from "./private/admin/pages/DashboardPage";
import { ProfilePage } from "./private/admin/pages/ProfilePage";
import { PublicLayout } from "./public/layouts/PublicLayout";
import { AdminLayout } from "./private/admin/layout/AdminLayout";

function App() {
  return (
    <>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />}></Route>
          <Route path="/login" element={<LoginPage />}></Route>

          {/* Rutas Anidadas bajo /productos */}
          <Route path="productos" element={<ProductsPages />}>
            <Route index element={<FeaturePage />} />
            <Route path="destacados" element={<FeaturePage />} />
            <Route path="ofertas" element={<OffersPage />} />
          </Route>
        </Route>

        <Route element={<AdminLayout />}>
          {/* === ZONA PRIVADA (Preparada para proteger en el siguiente tema) === */}
          <Route path='dashboard' element={<DashboardPage />} />
          <Route path='perfil' element={<ProfilePage />} />

          {/* Ruta comodín: redirige a Home si la URL no existe */}
          <Route path='/*' element={<Navigate to='/' />} />
        </Route>
        
      </Routes>
    </>
  );
}

export default App;
