import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const ClientLayout = () => {
  const location = useLocation();
  const isNotFound = location.pathname === "*";

  return (
    <div className="user-layout">
      {!isNotFound && <Header />}
      <main>
        <Outlet />
      </main>
      {!isNotFound && <Footer />}
    </div>
  );
};

export default ClientLayout;
