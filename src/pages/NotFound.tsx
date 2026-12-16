import { Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/Footer";
import './NotFound.css'

function NotFound() {
  return (
    <>
      <Header/>

      <main className="not-found-container">
        <section className="not-found-card">
          <span className="not-found-badge">Erro 404</span>
          <h1>Página não encontrada</h1>
          <p>
            O endereço que você tentou acessar não existe ou foi removido.
            Volte para o painel inicial ou acesse diretamente a listagem de
            entregas.
          </p>

          <div className="not-found-actions">
            <Link to="/" className="btn-primary">
              Voltar para o início
            </Link>
            <Link to="/deliveries" className="btn-secondary">
              Ver entregas
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default NotFound;