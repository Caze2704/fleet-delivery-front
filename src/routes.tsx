import { Route, Routes, BrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import VehicleForm from "./pages/Vehicle/VechileForm";
import Vehicles from "./pages/Vehicle/Vehicle";
import DeliveryDetails from "./pages/Delivery/DeliveryDetails";

function Router() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />}/>
                    <Route path="/vehicle/create" element={<VehicleForm />}/>
                    <Route path="/vehicle/" element={<Vehicles />}/>
                    <Route path="/delivery/:id" element={<DeliveryDetails />}/>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default Router