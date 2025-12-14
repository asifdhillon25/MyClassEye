import "./App.css";
import React from "react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import MainLayout from "./layout/MainLayout";
import Login from "./pages/Login";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

export default function App() {
  const router = createBrowserRouter([
    // Standalone login route
    {
      path: "/login",
      element: <Login />,
    },
    // Routes wrapped with MainLayout
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "/", // Home page
          element: <Home />,
        },
       {path: "dashboard", // Dashboard page
        element: <Dashboard />,
       },
        // Add more pages here as children to use MainLayout
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
