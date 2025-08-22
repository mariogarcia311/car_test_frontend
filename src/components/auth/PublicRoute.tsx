import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuthStore } from "@/stores/useAuthStore";

interface PublicRouteProps {
  children: ReactNode;
}

export const PublicRoute = ({ children }: PublicRouteProps) => {
  const { token } = useAuthStore();

  if (token) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
};
