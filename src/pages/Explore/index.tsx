
import { Box, Typography } from "@mui/material";
import WhatsHappening from "../../components/WhatsHappening";
import { whatsHappening } from "../../config/data/whatsHappening";

function Explore() {
    return (
        <Box>
            <Box sx={{ padding: "16px", borderBottom: "1px solid #e0e0e0" }}>
                <Typography variant="h6" sx={{ fontWeight: "700" }}>
                    Explorar
                </Typography>
            </Box>

            <Box sx={{ padding: "16px" }}>
                <WhatsHappening items={whatsHappening} />
            </Box>
        </Box>
    );
}

export default Explore;
