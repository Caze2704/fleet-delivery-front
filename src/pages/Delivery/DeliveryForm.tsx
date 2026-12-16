import { useState } from "react";
import axios from "axios";
import type { Props } from "../../types/Props";
import type { CreateDeliveryDTO } from "../../types/Delivery";
import { api } from "../../service/api";
import Header from "../../components/header";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
import './DeliveryForm.css'

const initialFormState = {
  description: "",
  weightKG: "",
  latitude: "",
  longitude: "",
};

function DeliveryForm(props: Props) {
  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!formData.description.trim()) {
      return setError("Preencha a descrição da entrega!");
    }

    if (!formData.weightKG || +formData.weightKG <= 0) {
      return setError("Informe um peso válido maior que zero!");
    }

    if (formData.latitude === "" || formData.longitude === "") {
      return setError("Preencha a latitude e a longitude de destino!");
    }

    setLoading(true);

    try {
      const data: CreateDeliveryDTO = {
        description: formData.description.trim(),
        weightKG: +formData.weightKG,
        destination: [+formData.latitude, +formData.longitude],
      };

      await api.post("/deliveries", data);

      setSuccess("Entrega cadastrada com sucesso!");
      setFormData(initialFormState);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const apiMessage =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Erro ao cadastrar entrega.";
        setError(apiMessage);
      } else {
        setError("Não foi possível completar a solicitação.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header title="Fleet Delivery" />

      <section className="delivery-form-section">
        <form onSubmit={handleSubmit}>
          <fieldset>
            <legend>
              <h2>{props.title}</h2>
            </legend>

            <div>
              <label>
                Descrição da carga:
                <input
                  type="text"
                  name="description"
                  placeholder="Ex: Eletrônicos - Caixa 12"
                  value={formData.description}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div>
              <label>
                Peso da carga (kg):
                <input
                  type="number"
                  name="weightKG"
                  step="any"
                  value={formData.weightKG}
                  onChange={handleChange}
                />
                <small>Peso total dos itens a serem transportados</small>
              </label>
            </div>

            <div className="coords-row">
              <div>
                <label>
                  Latitude de destino:
                  <input
                    type="number"
                    name="latitude"
                    step="any"
                    value={formData.latitude}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div>
                <label>
                  Longitude de destino:
                  <input
                    type="number"
                    name="longitude"
                    step="any"
                    value={formData.longitude}
                    onChange={handleChange}
                  />
                </label>
              </div>
            </div>

            {error && <p role="alert">{error}</p>}
            {success && <p className="success-msg">{success}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Cadastrando..." : "Cadastrar"}
            </button>
            <Link to='/'>Voltar</Link>
          </fieldset>
        </form>
      </section>

      <Footer />
    </>
  );
}

export default DeliveryForm;