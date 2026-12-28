
import { Typography } from "@mui/material";
import { Container, LeftColumn, MainColumn, RightColumn } from "./styles";
import { Outlet } from "react-router-dom";

function Layout() {
    return (
        <Container>
            <LeftColumn>
                <Typography variant="h1" sx={{ fontSize: "16px" }}>
                    Navegação
                </Typography>
            </LeftColumn>

            <MainColumn>
                <Outlet />
            </MainColumn>

            <RightColumn>
                <Typography variant="h1" sx={{ fontSize: "16px" }}>
                    Assuntos em destaque
                </Typography>
            </RightColumn>
        </Container>
    );
}

export default Layout;
