import { Route, Routes, BrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import VehicleForm from "./pages/Vehicle/VechileForm";
import Vehicles from "./pages/Vehicle/Vehicle";

function Router() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />}/>
                    <Route path="/vehicle/create" element={<VehicleForm />}/>
                    <Route path="/vehicle/" element={<Vehicles />}/>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default Router