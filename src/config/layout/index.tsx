
import { Typography } from "@mui/material";
import { Container, LeftColumn, MainColumn, RightColumn } from "./styles";
import { Outlet } from "react-router-dom";
import Nav from "../../components/Nav";
import RightSidebar from "../../components/RightSidebar";

function Layout() {
    return (
        <Container>
            <LeftColumn>
                <Nav />
            </LeftColumn>

            <MainColumn>
                <Outlet />
            </MainColumn>

            <RightColumn>
                <Typography variant="h1" sx={{ fontSize: "16px" }}>
                    <RightSidebar />
                </Typography>
            </RightColumn>
        </Container>
    );
}

export default Layout;
