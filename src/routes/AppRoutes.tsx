import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/auth/Login";
import PrivateRoute from "./PrivateRoute";
import Dashboard from "../pages/dashboard/dashboard";
import ServerError from "../pages/errors/ServerError";
import Forbidden from "../pages/errors/Forbidden";

const AppRoutes: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
        
        <Route path="/500" element={<ServerError />} />
        <Route path="/403" element={<Forbidden />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
