
import { Button, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import WhatsHappening from "../WhatsHappening";
import { whatsHappening } from "../../config/data/whatsHappening";

function RightSidebar() {
    const navigate = useNavigate();

    return (
        <Paper elevation={0} sx={{ backgroundColor: "rgb(233, 233, 233)", borderRadius: "16px", padding: "16px", width: "100%" }} >

            <Typography variant="h1" sx={{ fontWeight: "bold", fontSize: "14px", marginBottom: "20px" }} >
                O que está acontecendo?
            </Typography>

            <WhatsHappening items={whatsHappening.slice(0, 5)} />

            <Button onClick={() => navigate("/explore")} sx={{ fontSize: "10px", textTransform: "none", color: "#2196e8", padding: 0 }} >
                Mostrar mais
            </Button>
        </Paper>
    );
}

export default RightSidebar;
