import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import useGlobalReducer from "./hooks/useGlobalReducer.jsx";
import PrivateRoute from "./components/PrivateRoute.jsx";
import { Layout } from "./pages/Layout.jsx"
import ProfilePage from "./pages/ProfilePage.jsx";
import { Home } from "./pages/Home.jsx";
import { Demo } from "./pages/Demo.jsx";

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rutas Públicas */}
        <Route index element={<Home />}></Route>
        <Route path="/login-redirected" element={<LoginPage location="Private" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Rutas Privadas */}
        <Route
          path="/private"
          element={<PrivateRoute><Demo /></PrivateRoute>}
        />
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}