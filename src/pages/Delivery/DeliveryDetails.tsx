import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import type { Delivery } from "../../types/Delivery";
import { api } from "../../service/api";
import Header from "../../components/header";
import Footer from "../../components/Footer";
import './DeliveryDetails.css'

async function fetchDeliveryById(id: string): Promise<Delivery | null> {
  const response = await api.get<Delivery[] | { deliveries: Delivery[] }>("/deliveries");
  const list = Array.isArray(response.data)
    ? response.data
    : response?.data?.deliveries ?? [];

  return list.find((item) => String(item.id) === id) ?? null;
}

function DeliveryDetails() {
  const { id } = useParams<{ id: string }>();
  const [delivery, setDelivery] = useState<Delivery | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDelivery() {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const found = await fetchDeliveryById(id);
        setDelivery(found);
      } catch (err) {
        console.log(err);
        setError("Erro ao carregar os dados da entrega.");
      } finally {
        setLoading(false);
      }
    }

    loadDelivery();
  }, [id]);

  async function handleStatusAction(action: "start" | "complete" | "cancel") {
    if (!id) return;

    setActionLoading(true);
    setError(null);

    try {
      // Ajuste o verbo HTTP e o caminho conforme suas rotas no Express
      await api.patch(`/deliveries/${id}/${action}`);

      const updated = await fetchDeliveryById(id);
      setDelivery(updated);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const apiMessage =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Não foi possível atualizar o status da entrega.";
        setError(apiMessage);
      } else {
        setError("Erro inesperado ao atualizar a entrega.");
      }
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) return <p>Carregando entrega...</p>;

  return (
    <>
      <Header title="Fleet Delivery" />

      <main className="delivery-details-container">
        <div className="delivery-details-header">
          <h2>Detalhes da Entrega</h2>
          <Link to="/">Voltar para entregas</Link>
        </div>

        {!delivery ? (
          <p className="empty-state">Entrega não encontrada.</p>
        ) : (
          <section className="delivery-card">
            <div className="delivery-info">
              <p>
                <strong>ID:</strong> {delivery.id}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={`status-badge status-${delivery.status}`}>
                  {delivery.status}
                </span>
              </p>
              <p>
                <strong>Destino:</strong>{" "}
                {Array.isArray(delivery.destination)
                  ? delivery.destination.join(", ")
                  : String(delivery.destination ?? "-")}
              </p>
              {delivery.weightKG !== undefined && (
                <p>
                  <strong>Peso da carga:</strong> {delivery.weightKG} kg
                </p>
              )}
              {delivery.vehicleId && (
                <p>
                  <strong>Veículo alocado:</strong> {delivery.vehicleId}
                </p>
              )}
            </div>

            {error && <p role="alert">{error}</p>}

            <div className="delivery-actions">
              {delivery.status === "aguardando_coleta" && (
                <button
                  type="button"
                  className="btn-start"
                  disabled={actionLoading}
                  onClick={() => handleStatusAction("start")}
                >
                  {actionLoading ? "Processando..." : "Iniciar entrega"}
                </button>
              )}

              {delivery.status !== "aguardando_coleta" &&
                delivery.status !== "entregue" &&
                delivery.status !== "cancelada" && (
                  <button
                    type="button"
                    className="btn-complete"
                    disabled={actionLoading}
                    onClick={() => handleStatusAction("complete")}
                  >
                    {actionLoading ? "Processando..." : "Concluir entrega"}
                  </button>
                )}

              {delivery.status !== "entregue" &&
                delivery.status !== "cancelada" && (
                  <button
                    type="button"
                    className="btn-cancel"
                    disabled={actionLoading}
                    onClick={() => handleStatusAction("cancel")}
                  >
                    {actionLoading ? "Processando..." : "Cancelar entrega"}
                  </button>
                )}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default DeliveryDetails;