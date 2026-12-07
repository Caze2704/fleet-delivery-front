import { Route, Routes, BrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import VehicleForm from "./pages/Vehicle/VechileForm";

function Router() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />}/>
                    <Route path="/vehicle/create" element={<VehicleForm />}/>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default Router