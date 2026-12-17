import { Outlet } from "react-router";
import { NavBar } from "../componets/NavBar";
import { Footer } from "../../common/components/Footer";
import { Breadcrumbs } from "../../common/components/Breadcrumbs";

export const PublicLayout = () => {
    return (
        <>
            <header className="container">
                <h1 className="mb-4 mt-2">ROUTAS APP</h1>
                <NavBar />
                <Breadcrumbs/>
            </header>
            <main className="container mt-3">
                <Outlet />
            </main>
            <Footer />
            
        </>
    );
};
