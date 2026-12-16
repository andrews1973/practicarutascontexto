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
                {/* no tiene path, Esto significa que actúa como un layout contenedor de las rutas hijas
                el componente PublicLayout debe tener también un <Outlet /> */}
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />}></Route>
                    <Route path="/login" element={<LoginPage />}></Route>

                    {/* Rutas Anidadas bajo /productos, las rutas hijas se muestran dentro del componente padre */}
                    {/* Por eso, ProductsPages.jsx necesita utilizar <Outlet />*/}
                    <Route path="productos" element={<ProductsPages />}>
                        {/*página predeterminada de esa sección */}
                        <Route index element={<FeaturePage />} />{" "}
                        <Route path="destacados" element={<FeaturePage />} />
                        <Route path="ofertas" element={<OffersPage />} />
                    </Route>
                </Route>

                <Route element={<AdminLayout />}>
                    {/* === ZONA PRIVADA (Preparada para proteger en el siguiente tema) === */}
                    <Route path="dashboard" element={<DashboardPage />} />
                    <Route path="perfil" element={<ProfilePage />} />
                </Route>

                {/* Ruta comodín: redirige a Home si la URL no existe */}
                <Route path="/*" element={<Navigate to="/" />} />
            </Routes>
        </>
    );
}

export default App;
