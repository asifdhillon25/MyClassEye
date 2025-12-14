import "./App.css";
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import AddStudent from "./pages/AddStudent";
import MainLayout from "./layout/MainLayout";

export default function App() {
  const router = createBrowserRouter([
    // Standalone login route (no layout)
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
        {
          path: "/add-student", // Add Student page
          element: <AddStudent />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
