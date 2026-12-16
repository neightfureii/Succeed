import { createBrowserRouter } from "react-router-dom";
import { RequireAuth, RequireRole } from "./auth/guards";
import Layout from "./components/Layout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";
import DashboardPage from "./pages/DashboardPage";
import InventoryPage from "./pages/InventoryPage";
import ProjectsPage from "./pages/ProjectsPage";
import AccountsPage from "./pages/AccountsPage";
import VasthuCalculator from "./pages/VasthuCalculator";
import EmployeesPage from "./pages/EmployeesPage";
import ProfilePage from "./pages/ProfilePage";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <Layout />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: "inventory", element: <InventoryPage /> },
          { path: "projects", element: <ProjectsPage /> },
          { path: "accounts", element: <AccountsPage /> },
          { path: "vasthu", element: <VasthuCalculator /> },
          { path: "profile", element: <ProfilePage /> },
          {
            element: <RequireRole roles={["admin"]} />,
            children: [{ path: "employees", element: <EmployeesPage /> }],
          },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
