import { useAuthStore } from "@/stores/useAuthStore";

export const LoadingOverlay = () => {
  const { isLoading } = useAuthStore();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center space-y-4">
        {/* Spinner */}
        <div className="relative">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
        </div>

        {/* Texto de carga */}
        <div className="text-center">
          <p className="text-lg font-medium text-gray-700">Cargando...</p>
          <p className="text-sm text-gray-500">Por favor espera</p>
        </div>
      </div>
    </div>
  );
};
