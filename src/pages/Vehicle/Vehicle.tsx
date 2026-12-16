import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { Vehicle } from "../../types/Vehicle";
import { api } from "../../service/api";
import Header from "../../components/header";
import Footer from "../../components/Footer";
import { UpdateLocationDialog } from "./UpdateLocationDialog";
import "./Vehicle.css";

async function fetchVehicles(): Promise<Vehicle[]> {
  const response = await api.get<Vehicle[] | { vehicles: Vehicle[] }>("/vehicles/");
  return Array.isArray(response.data)
    ? response.data
    : response?.data?.vehicles ?? [];
}

function Vehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    async function loadVehicles() {
      try {
        const list = await fetchVehicles();
        setVehicles(list);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    loadVehicles();
  }, []);

  async function refreshVehicles() {
    try {
      const list = await fetchVehicles();
      setVehicles(list);
    } catch (error) {
      console.log(error);
    }
  }

  if (loading) return <p>carregando...</p>;

  return (
    <>
      <Header title="Fleet Delivery" />

      <main className="vehicle-container">
        <div className="vehicle-header">
          <h2>Veículos</h2>
          <Link to="/vehicle/create">Cadastrar novo veículo</Link>
        </div>

        {vehicles.length === 0 ? (
          <p>Nenhum veículo cadastrado.</p>
        ) : (
          <ul>
            {vehicles.map((vehicle) => (
              <li key={vehicle.id}>
                <div className="vehicle-info">
                  <p><strong>Placa:</strong> {vehicle.license_plate}</p>
                  <p><strong>Modelo:</strong> {vehicle.model}</p>
                  <p><strong>Capacidade:</strong> {vehicle.capacityKG} kg</p>
                  <p><strong>Localização:</strong> {vehicle.coordenate?.join(", ")}</p>
                  <p><strong>Status:</strong> {vehicle.status}</p>
                </div>

                <button type="button" onClick={() => setSelectedVehicle(vehicle)}>
                  Atualizar localização
                </button>
              </li>
            ))}
          </ul>
        )}

        {selectedVehicle && (
          <UpdateLocationDialog
            key={selectedVehicle.id}
            vehicle={selectedVehicle}
            onClose={() => setSelectedVehicle(null)}
            onSuccess={refreshVehicles}
          />
        )}
      </main>

      <Footer />
    </>
  );
}

export default Vehicles;