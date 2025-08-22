import type { ReactNode } from "react";
import { useAuthStore } from "@/stores/useAuthStore";
import { LoadingOverlay } from "./LoadingOverlay";

interface AppWrapperProps {
  children: ReactNode;
}

export const AppWrapper = ({ children }: AppWrapperProps) => {
  const { isLoading } = useAuthStore();

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        className={`w-full h-full transition-opacity duration-300 ${
          isLoading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {children}
      </div>
      <LoadingOverlay />
    </div>
  );
};
