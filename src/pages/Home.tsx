import { useState, useEffect } from "react"
import Header from "../components/header"
import type { Delivery } from "../types/Delivery"
import { api } from "../service/api";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

function Home() {

    const [deliveries, setDeliveries] = useState<Delivery[]>([]);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadDeliveries() {
            try {
                const response = await api.get<Delivery[] | {deliveries: Delivery[]}>("/deliveries/")
                console.log("resposta da API:", response.data)

                const list = Array.isArray(response.data)
                ? response.data
                : response.data.deliveries ?? []

                setDeliveries(list)
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }
        }

        loadDeliveries()
    }, [])

    if(loading) return <p>Carregando...</p>

    return (
        <>
            <Header title="Bem-vindo ao Fleet Delivery!"/>

            <h2>Entregas:</h2>
            <ul>
                {deliveries.map(delivery => (
                    <li key={delivery.id}>
                        Destino: {delivery.destination[0]}, {delivery.destination[1]} - status: {delivery.status} <br></br>
                        <Link to="#">Acessar entrega</Link>
                    </li>
                ))}
            </ul>

            <Footer />
        </>
    )
}

export default Home