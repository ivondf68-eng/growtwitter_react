
import { Typography } from "@mui/material";
import { Container, LeftColumn, MainColumn, RightColumn } from "./styles";
import { Outlet } from "react-router-dom";
import Nav from "../../components/Nav";
import RightSidebar from "../../components/RightSidebar";
import ModalLoading from "../../components/ModalLoading";
import { useAppSelector } from "../data/hooks";

function Layout() {
    const loading = useAppSelector((state) => state.tweets.loading);

    return (
        <>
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

            <ModalLoading open={loading} />
        </>
    );
}

export default Layout;
