import { useEffect, useState } from "react";
import { DataGrid, GridActionsCellItem } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";
import { Edit as EditIcon, Delete as DeleteIcon } from "@mui/icons-material";
import { useAuthStore } from "@/stores/useAuthStore";
import { useCarsStore } from "@/stores/useCarsStore";
import { AddCarModal } from "@/components/organisms/AddCarModal";
import { EditCarModal } from "@/components/organisms/EditCarModal";
import { DeleteCarModal } from "@/components/organisms/DeleteCarModal";
import type { Car } from "@/api/types/cars";
import { localeText } from "@/config/localeText";

export const Home = () => {
  const { user, logout } = useAuthStore();
  const { cars, isLoading, getAll } = useCarsStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  useEffect(() => {
    getAll();
  }, [getAll]);

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 70,
      type: "number",
    },
    {
      field: "brand",
      headerName: "Marca",
      width: 150,
      editable: false,
    },
    {
      field: "model",
      headerName: "Modelo",
      width: 150,
      editable: false,
    },
    {
      field: "year",
      headerName: "Año",
      width: 100,
      type: "number",
      editable: false,
    },
    {
      field: "licensePlate",
      headerName: "Placa",
      width: 130,
      editable: false,
    },
    {
      field: "color",
      headerName: "Color",
      width: 120,
      editable: false,
    },
    {
      field: "actions",
      type: "actions",
      headerName: "Acciones",
      width: 120,
      getActions: (params) => [
        <GridActionsCellItem
          key="edit"
          icon={<EditIcon />}
          label="Editar"
          onClick={() => handleEdit(params.row.id)}
        />,
        <GridActionsCellItem
          key="delete"
          icon={<DeleteIcon />}
          label="Eliminar"
          onClick={() => handleDelete(params.row.id)}
        />,
      ],
    },
  ];

  const handleEdit = (id: number) => {
    const car = cars.find((c) => c.id === id);
    if (car) {
      setSelectedCar(car);
      setIsEditModalOpen(true);
    }
  };

  const handleDelete = (id: number) => {
    const car = cars.find((c) => c.id === id);
    if (car) {
      setSelectedCar(car);
      setIsDeleteModalOpen(true);
    }
  };

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-x-hidden">
      <header className="bg-white shadow-sm border-b flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold text-gray-900">Cars App</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Bienvenido, {user?.username}
              </span>
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-[100%] lg:max-w-7xl">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6 max-md:flex-col max-md:gap-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Gestión de Cars
            </h2>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Agregar Car
            </button>
          </div>

          <div className="h-auto w-full">
            <DataGrid
              rows={cars}
              columns={columns}
              loading={isLoading}
              pageSizeOptions={[5, 10, 25]}
              initialState={{
                pagination: {
                  paginationModel: { page: 0, pageSize: 10 },
                },
              }}
              disableRowSelectionOnClick
              localeText={localeText}
            />
          </div>
        </div>
      </main>

      <AddCarModal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <EditCarModal
        open={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedCar(null);
        }}
        car={selectedCar}
      />

      <DeleteCarModal
        open={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedCar(null);
        }}
        car={selectedCar}
      />
    </div>
  );
};
