import { Navigate } from "react-router";
import { useAuth } from "./authContext";
import type { JSX } from "react";

interface Props {
  children: JSX.Element;
  requiredRole?: "Admin" | "User";
}

export function ProtectedRoute({ children, requiredRole }: Props) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" />;
  }

  return children;
}
