import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "../../pages/Login";
import NotFound from "../../pages/NotFound";
import Layout from "../layout";
import Tweet from "../../components/Tweet";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<Layout />}>
                    <Route
                        path="/"
                        element={<Tweet />}
                    />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;