import React, { useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import "./css/style.css";
import "./Assets/css/global.css";
import "./charts/ChartjsConfig";

// Import pages
import Dashboard from "./pages/Dashboard";
import Login from "./components/Auth/Login";
import Layout from "./components/Layout";
import { useSelector } from "react-redux";
import ApproveSection from "./components/Auth/ApproveSection";
import PrivacyPolicy from "./components/Auth/PrivacyPolicy";
import Unsubscribe from "./components/Auth/Unsubscribe";

function App() {
  const location = useLocation();

  const { permissions } = useSelector((state) => state?.auth);

  useEffect(() => {
    document.querySelector("html").style.scrollBehavior = "auto";
    window.scroll({ top: 0 });
    document.querySelector("html").style.scrollBehavior = "";
  }, [location.pathname]); // triggered on route change

  const isAuthenticated = localStorage.getItem("isauthenticatesd");

  return (
    <>
      <Routes>
        {isAuthenticated ? (
          <Route path="/*" element={<Layout />} />
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}

        <Route path="/login" index element={<Login />} />
        <Route path="/approve-contact/:id" element={<ApproveSection />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/unsubscribe" element={<Unsubscribe />} />
      </Routes>
    </>
  );
}

export default App;
