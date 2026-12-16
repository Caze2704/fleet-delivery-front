import { useState } from "react";
import type { Props } from "../../types/Props";
import Footer from "../../components/Footer";
import type { CreateVehicleDTO } from "../../types/Vehicle";
import { api } from "../../service/api";
import axios from "axios";
import './VehicleForm.css'
import Header from "../../components/header";
import Loading from "../../components/Loading";

const initialFormState = {
    license_plate: "",
    model: "",
    capacityKG: "",
    latitude: "",
    longitude: "",
}

function VehicleForm(props: Props) {
    const [formData, setFormData] = useState(initialFormState);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const {name, value, type} = e.target
        setFormData({
            ...formData,
            [name]: type === "number" ? value : value
        })
    }

    async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setError(null)
        setSuccess(null)

        if(!formData.license_plate.trim() || !formData.model.trim()) {
            return setError("Preencha a placa e/ou o modelo do veículo!")
        }

        setLoading(true)

        try {
            const data: CreateVehicleDTO = {
                license_plate: formData.license_plate.trim(),
                model: formData.model.trim(),
                capacityKG: +formData.capacityKG,
                coordenate: [+formData.latitude, +formData.longitude],
            }

            await api.post("/vehicles", data)

            setSuccess("Veículo cadastrado com sucesso!")
            setFormData(initialFormState)
        } catch (err) {
            if(axios.isAxiosError(err)) {
                const apiMessage = 
                err.response?.data?.message ||
                err.response?.data?.error || 
                "Erro ao cadastrar veículo"
                setError(apiMessage)
            } else {
                setError("Não foi possível completar a solicitação.")
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
        <Header/>

        {loading ? (
        <Loading message="Carregando entregas..." />
        ) : (
            
        <main className="vehicle-form-section">

            <section>
                <form onSubmit={handleSubmit}>
                    <fieldset>
                        <legend>
                            <h2>{props.title}</h2>
                        </legend>

                        <div>
                            <label>Placa do veículo:
                                <input type="text" name="license_plate" value={formData.license_plate} onChange={handleChange}/>
                            </label>
                        </div>

                        <div>
                            <label>Modelo do veículo:
                                <input type="text" name="model" value={formData.model} onChange={handleChange}/>
                            </label>
                        </div>

                        <div>
                            <label>Capacidade do veículo:
                                <input type="number" name="capacityKG" value={formData.capacityKG} onChange={handleChange}/>
                                <small>Quanto o veículo consegue carregar?</small>
                            </label>
                        </div>

                        <div className="coords-row">
                            <div>
                            <label>Latitude:
                                <input type="number" name="latitude" step="any" value={formData.latitude} onChange={handleChange}/>
                            </label>
                        </div>

                        <div>
                            <label>Longitude:
                                <input type="number" name="longitude" step="any" value={formData.longitude} onChange={handleChange}/>
                            </label>
                        </div>
                        </div>

                        {error && <p role="alert">{error}</p>}
                        {success && <p className="success-msg">{success}</p>}

                        <button type="submit" disabled={loading}>
                        {loading ? "Cadastrando..." : "Cadastrar"}
                        </button>
                    </fieldset>
                </form>
            </section>
        </main>

        )}

        <Footer />
        </>
    )
}

export default VehicleForm