import { Route, Routes, BrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import VehicleForm from "./pages/Vehicle/VechileForm";
import Vehicles from "./pages/Vehicle/Vehicle";
import DeliveryDetails from "./pages/Delivery/DeliveryDetails";
import DeliveryForm from "./pages/Delivery/DeliveryForm";
import Deliveries from "./pages/Delivery/Delivery";
import NotFound from "./pages/NotFound";

function Router() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />}/>
                    <Route path="/vehicle/create" element={<VehicleForm />}/>
                    <Route path="/vehicle/" element={<Vehicles />}/>
                    <Route path="/delivery" element={<Deliveries />}/>
                    <Route path="/delivery/:id" element={<DeliveryDetails />}/>
                    <Route path="/delivery/create" element={<DeliveryForm />}/>
                    <Route path="*" element={<NotFound />}/>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default Router