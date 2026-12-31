import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "../../pages/Login";
import NotFound from "../../pages/NotFound";
import Layout from "../layout";
import Home from "../../pages/Home";
import Explore from "../../pages/Explore";
import Profile from "../../pages/Profile";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                    <Route element={<Layout />}>
                        <Route
                            path="/"
                            element={<Home />}
                        />

                        <Route
                            path="/explore"
                            element={<Explore />}
                        />

                        <Route
                            path="/profile"
                            element={<Profile />}
                        />

                        <Route
                            path="/profile/:idUser"
                            element={<Profile />}
                        />
                    </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;