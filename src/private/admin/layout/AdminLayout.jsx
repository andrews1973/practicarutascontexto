import React from "react";
import { NavBar } from "../../../public/componets/NavBar";
import { Outlet } from "react-router";
import { Footer } from "../../../common/components/Footer";
import { Breadcrumbs } from "../../../common/components/Breadcrumbs";
import "./AdminLayout.css";

export const AdminLayout = () => {
    return (
        <>
            <header className="container">
                <h1 className="mb-4 mt-2">ZONA ADMINISTRACION</h1>
                
                
                <NavBar />
                <Breadcrumbs/>
                <div className="hero-img"><img src="src/assets/sauron.jpeg" alt="mordor" /></div>
                
            </header>
            <main className="container mt-3">
                <h1>Esto es PRIVATE layout</h1>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};
