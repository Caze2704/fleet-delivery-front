import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import type { Delivery, StartDeliveryDTO } from "../../types/Delivery";
import type { Vehicle } from "../../types/Vehicle";
import { api } from "../../service/api";
import Header from "../../components/header";
import Footer from "../../components/Footer";
import Loading from "../../components/Loading";
import "./DeliveryDetails.css";

async function fetchDeliveryAndVehicles(id: string) {
  const [deliveriesRes, vehiclesRes] = await Promise.all([
    api.get<Delivery[] | { deliveries: Delivery[] }>("/deliveries"),
    api.get<Vehicle[] | { vehicles: Vehicle[] }>("/vehicles"),
  ]);

  const deliveriesList = Array.isArray(deliveriesRes.data)
    ? deliveriesRes.data
    : deliveriesRes?.data?.deliveries ?? [];

  const vehiclesList = Array.isArray(vehiclesRes.data)
    ? vehiclesRes.data
    : vehiclesRes?.data?.vehicles ?? [];

  const foundDelivery =
    deliveriesList.find((item) => String(item.id) === id) ?? null;

  return { delivery: foundDelivery, vehicles: vehiclesList };
}

function DeliveryDetails() {
  const { id } = useParams<{ id: string }>();
  const [delivery, setDelivery] = useState<Delivery | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const data = await fetchDeliveryAndVehicles(id);
        setDelivery(data.delivery);
        setVehicles(data.vehicles);
      } catch (err) {
        console.log(err);
        setError("Erro ao carregar os dados da entrega.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  async function handleStartDelivery() {
    if (!id) return;

    if (!selectedVehicleId) {
      setError("Selecione um veículo disponível para iniciar a entrega.");
      return;
    }

    setActionLoading(true);
    setError(null);

    try {
      const payload: StartDeliveryDTO = { vehicleId: selectedVehicleId };
      // Confira se a rota no Express é /deliveries/start/:id ou /deliveries/:id/start
      await api.patch(`/deliveries/${id}/start`, payload);

      const updated = await fetchDeliveryAndVehicles(id);
      setDelivery(updated.delivery);
      setVehicles(updated.vehicles);
      setSelectedVehicleId("");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const apiMessage =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Erro ao iniciar a entrega.";
        setError(apiMessage);
      } else {
        setError("Não foi possível completar a solicitação.");
      }
    } finally {
      setActionLoading(false);
    }
  }

  async function handleStatusAction(action: "complete" | "cancel") {
    if (!id) return;

    setActionLoading(true);
    setError(null);

    try {
      await api.patch(`/deliveries/${id}/${action}`);

      const updated = await fetchDeliveryAndVehicles(id);
      setDelivery(updated.delivery);
      setVehicles(updated.vehicles);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const apiMessage =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Não foi possível atualizar o status da entrega.";
        setError(apiMessage);
      } else {
        setError("Não foi possível completar a solicitação.");
      }
    } finally {
      setActionLoading(false);
    }
  }

  const allocatedVehicle = vehicles.find((v) => v.id === delivery?.vehicleId);
  const availableVehicles = vehicles.filter(
    (v) => v.status === "disponivel"
  );

  return (
    <>
      <Header/>

      {loading ? (
        <Loading message="Carregando entregas..." />
      ) : (

      <main className="delivery-details-container">
        <div className="delivery-details-header">
          <h2>Detalhes da Entrega</h2>
          <Link to="/delivery">Voltar para entregas</Link>
        </div>

        {!delivery ? (
          <p className="empty-state">Entrega não encontrada.</p>
        ) : (
          <section className="delivery-card">
            <div className="delivery-info">
              <p>
                <strong>Código de rastreio:</strong> {delivery.trackingCode}
              </p>
              <p>
                <strong>Descrição:</strong> {delivery.description}
              </p>
              <p>
                <strong>Peso da carga:</strong> {delivery.weightKG} kg
              </p>
              <p>
                <strong>Destino (Lat, Long):</strong>{" "}
                {delivery.destination?.join(", ")}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={`status-badge status-${delivery.status}`}>
                  {delivery.status}
                </span>
              </p>
              <p>
                <strong>Veículo:</strong>{" "}
                {allocatedVehicle
                  ? `${allocatedVehicle.license_plate} — ${allocatedVehicle.model}`
                  : delivery.vehicleId ?? "Nenhum veículo alocado"}
              </p>
              <p>
                <strong>Criada em:</strong>{" "}
                {new Date(delivery.createdAt).toLocaleString("pt-BR")}
              </p>
            </div>

            {error && <p role="alert">{error}</p>}

            {delivery.status === "aguardando_coleta" && (
              <div className="start-delivery-box">
                <label>
                  Selecione o veículo para transporte:
                  <select
                    value={selectedVehicleId}
                    onChange={(e) => setSelectedVehicleId(e.target.value)}
                    disabled={actionLoading}
                  >
                    <option value="">-- Escolha um veículo --</option>
                    {availableVehicles.map((vehicle) => (
                      <option key={vehicle.id} value={vehicle.id}>
                        {vehicle.license_plate} - {vehicle.model} ({vehicle.capacityKG} kg)
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  className="btn-start"
                  disabled={actionLoading}
                  onClick={handleStartDelivery}
                >
                  {actionLoading ? "Iniciando..." : "Iniciar entrega"}
                </button>
              </div>
            )}

            {(delivery.status === "aguardando_coleta" ||
              delivery.status === "em_transito") && (
              <div className="delivery-actions">
                {delivery.status === "em_transito" && (
                  <button
                    type="button"
                    className="btn-complete"
                    disabled={actionLoading}
                    onClick={() => handleStatusAction("complete")}
                  >
                    {actionLoading ? "Processando..." : "Concluir entrega"}
                  </button>
                )}

                <button
                  type="button"
                  className="btn-cancel"
                  disabled={actionLoading}
                  onClick={() => handleStatusAction("cancel")}
                >
                  {actionLoading ? "Processando..." : "Cancelar entrega"}
                </button>
              </div>
            )}
          </section>
        )}
      </main>

      )}

      <Footer />
    </>
  );
}

export default DeliveryDetails;