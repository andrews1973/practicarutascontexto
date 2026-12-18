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
import { PrivateRoutes } from "./routes/PrivateRoutes";
import { PublicRoutes } from "./routes/PublicRoutes";
import { AllProductsPage } from "./public/pages/AllProductsPage";

function App() {
    return (
        <>
            <Routes>
                <Route element={<PublicLayout />}>
                    {/* --- RUTAS ABIERTAS (accesibles para todo el mundo) --- */}
                    {/* routas no anidadas  */}
                    <Route path="/" element={<HomePage />}></Route>
                    {/* Rutas Anidadas bajo /productos */}
                    <Route path="productos" element={<ProductsPages />}>
                        <Route index element={<FeaturePage />} />
                        <Route path="todoslosproductos" element={<AllProductsPage />} />
                        <Route path="destacados" element={<FeaturePage />} />
                        <Route path="ofertas" element={<OffersPage />} />
                    </Route>

                    <Route element={<PublicRoutes />}>
                        {/* tambien resgistro aqui si estas logeado no las ves solo si estas desloageado  */}
                        <Route path="/login" element={<LoginPage />}></Route>
                    </Route>
                </Route>

                {/* --- RUTAS PRIVADAS (requieren sesión activa y rol 'admin') --- */}
                <Route element={<PrivateRoutes requiredRole={"admin"} />}>
                    <Route element={<AdminLayout />}>
                        <Route path="dashboard" element={<DashboardPage />} />
                        <Route path="perfil" element={<ProfilePage />} />

                        {/* Ruta comodín: redirige a Home si la URL no existe opcional tiene replace = true para que no pueda volver atras */}
                        <Route path="/*" element={<Navigate to="/" />} />
                    </Route>
                </Route>
            </Routes>
        </>
    );
}

export default App;
