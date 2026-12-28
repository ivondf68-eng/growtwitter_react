import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "../../pages/Login";
import NotFound from "../../pages/NotFound";
import Layout from "../layout";
import { Typography } from "@mui/material";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<Layout />}>
                    <Route
                        path="/"
                        element={
                            <Typography variant="h1" sx={{ fontSize: "16px" }}>
                                Página Inicial
                            </Typography>
                        }
                    />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;