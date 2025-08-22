import { createBrowserRouter, RouterProvider, Navigate } from "react-router";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import Login from "./components/views/Login";
import Register from "./components/views/Register";
import { Home } from "./components/views/Home";
import { AppWrapper } from "./components/ui/AppWrapper";
import { PrivateRoute } from "./components/auth/PrivateRoute";
import { PublicRoute } from "./components/auth/PublicRoute";

const router = createBrowserRouter([
  {
    path: "/login",
    element: (
      <PublicRoute>
        <Login />
      </PublicRoute>
    ),
  },
  {
    path: "/register",
    element: (
      <PublicRoute>
        <Register />
      </PublicRoute>
    ),
  },
  {
    path: "/home",
    element: (
      <PrivateRoute>
        <Home />
      </PrivateRoute>
    ),
  },
  {
    path: "/",
    element: <Navigate to="/home" replace />,
  },
]);

function App() {
  return (
    <div className="w-full h-screen overflow-hidden">
      <AppWrapper>
        <RouterProvider router={router} />
      </AppWrapper>
      <ToastContainer />
    </div>
  );
}

export default App;
