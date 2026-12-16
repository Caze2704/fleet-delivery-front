import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/Footer";
import type { Delivery } from "../types/Delivery";
import { api } from "../service/api";
import "./Home.css";

function Home() {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDeliveries() {
      try {
        const response = await api.get<Delivery[] | { deliveries: Delivery[] }>(
          "/deliveries/"
        );

        const list = Array.isArray(response.data)
          ? response.data
          : response.data?.deliveries ?? [];

        setDeliveries(list);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    loadDeliveries();
  }, []);

  const totalDeliveries = deliveries.length;
  const awaitingPickup = deliveries.filter(
    (d) => d.status === "aguardando_coleta"
  ).length;
  const inTransit = deliveries.filter(
    (d) => d.status === "em_transito"
  ).length;
  const completed = deliveries.filter(
    (d) => d.status === "entregue"
  ).length;

  return (
    <>
      <Header title="Fleet Delivery" />

      <main className="home-container">
        <section className="hero-section">
          <span className="hero-badge">Gestão Logística & Frota</span>
          <h1>Controle suas entregas e veículos em um só lugar</h1>
          <p>
            O <strong>Fleet Delivery</strong> centraliza o cadastro de cargas,
            a alocação de veículos disponíveis e o acompanhamento de rotas,
            permitindo gerenciar cada etapa da operação desde a coleta até a
            entrega final.
          </p>

          <div className="hero-actions">
            <Link to="/deliveries" className="btn-primary">
              Ver todas as entregas
            </Link>
            <Link to="/delivery/create" className="btn-secondary">
              Cadastrar nova entrega
            </Link>
          </div>
        </section>

        <section className="metrics-section">
          <h2>Resumo das Entregas</h2>

          {loading ? (
            <p className="metrics-loading">Carregando indicadores...</p>
          ) : (
            <div className="metrics-grid">
              <article className="metric-card metric-total">
                <span className="metric-label">Cadastradas</span>
                <strong className="metric-value">{totalDeliveries}</strong>
                <span className="metric-sub">Total registrado no sistema</span>
              </article>

              <article className="metric-card metric-waiting">
                <span className="metric-label">Aguardando coleta</span>
                <strong className="metric-value">{awaitingPickup}</strong>
                <span className="metric-sub">Prontas para iniciar rota</span>
              </article>

              <article className="metric-card metric-transit">
                <span className="metric-label">Em rota</span>
                <strong className="metric-value">{inTransit}</strong>
                <span className="metric-sub">Em transporte no momento</span>
              </article>

              <article className="metric-card metric-completed">
                <span className="metric-label">Concluídas</span>
                <strong className="metric-value">{completed}</strong>
                <span className="metric-sub">Entregues ao destino</span>
              </article>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;