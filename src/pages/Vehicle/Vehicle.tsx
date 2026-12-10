import { useState, useEffect } from "react"
import type { Vehicle } from "../../types/Vehicle"
import { api } from "../../service/api"
import Header from "../../components/header"
import Footer from "../../components/Footer"
import { Link } from "react-router-dom"

function Vehicles() {

    const [vehicles, setVehicles] = useState<Vehicle[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadVehicles() {
            try {
                const response = await api.get<Vehicle[] | {vehicles: Vehicle[]}>('/vehicles/')

                const list = Array.isArray(response.data)
                ? response.data
                : response?.data?.vehicles ?? []

                setVehicles(list)

            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }
        }

        loadVehicles()

    }, [])

    if(loading) return <p>carregando...</p>

    return (
        <>
            <Header title="Fleet Delivery"/>

            <main className="vehicle-container">
                <h2>Veículos</h2>
                <Link to="/vehicle/create">Cadastrar novo veículo</Link>
                
                {vehicles.length === 0 ? (
                    <p>Nenhum veículo cadastrado.</p>
                ): (
                    <ul>
                        {vehicles.map(vehicle => (
                            <li key={vehicle.id}>
                                Modelo: {vehicle.model} - Capacidade: {vehicle.capacityKG} - status: {vehicle.status} - Placa: {vehicle.license_plate} - Localização: {vehicle.coordenate.join(", ")}
                            </li>
                        ))}
                    </ul>
                )}
            </main>

            <Footer />
        </>
    )
}

export default Vehicles