import { Box, Typography } from "@mui/material";
import type { WhatsHappening as WhatsHappeningModel } from "../../models/whatsHappening.models";

interface WhatsHappeningProps {
    items: WhatsHappeningModel[];
}

function WhatsHappening(props: WhatsHappeningProps) {
    return (
        <Box>
            {props.items.map((item, index) => (
                <Box key={index} sx={{ marginBottom: "20px" }}>
                    <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "10px" }} >
                        {item.label}
                    </Typography>

                    <Typography variant="body1" sx={{ fontWeight: 600, fontSize: "12px" }} >
                        {item.title}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
}

export default WhatsHappening;
