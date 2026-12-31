import { Avatar, Box, Button, List, ListItemButton, Typography } from "@mui/material"
import logoGrowdev from "../../assets/logo_growtweet.svg"
import { Home, PersonOutlined, Tag } from "@mui/icons-material";
import defaultProfile from "../../assets/default_profile.png"
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ModalTweet from "../ModalTweet";
import { useAppDispatch } from "../../config/data/hooks";
import { createTweet } from "../../config/data/slices/tweetSlice";

interface User {
    idUser: string;
    nome: string;
    img?: string;
}

function Nav() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const [openModal, setOpenModal] = useState(false);

    const user: User = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login")
    }

    async function handleCreateTweet(message: string) {
        const result = await dispatch(createTweet(message));

        if (createTweet.fulfilled.match(result)) {
            setOpenModal(false);
            return true;
        }

        return false;
    }

    return (
        <Box component="nav" sx={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
            <Box component="img" src={logoGrowdev} alt="Growdev" sx={{ width: "100px" }} />

            <List sx={{ padding: "0", fontSize: "18px" }}>
                <ListItemButton onClick={() => navigate("/")} sx={{ padding: "8px 0px" }}>
                    <Home />
                    Página Inicial
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/explore")} sx={{ padding: "8px 0px" }}>
                    <Tag />
                    Explorar
                </ListItemButton>

                <ListItemButton onClick={() => navigate("/profile")} sx={{ padding: "8px 0px" }}>
                    <PersonOutlined />
                    Perfil
                </ListItemButton>
            </List>

            <Button variant="contained" onClick={() => setOpenModal(true)} sx={{ padding: "12px", borderRadius: "25px", fontSize: "16px", textTransform: "none", backgroundColor: "#2196e8", width: "150px", marginTop: "10px" }} >
                Tweetar
            </Button>

            <Box onClick={() => navigate("/profile")} sx={{ display: "flex", alignItems: "center", marginTop: "auto",paddingBottom: "10px"}}>
                <Box sx={{ display: "flex", alignItems: "center", marginTop: "auto", paddingBottom: "10px" }}>
                    <Avatar src={user?.img ?? defaultProfile} sx={{ backgroundColor: "#fff", position: "relative", zIndex: "3" }}>
                        {user?.nome?.charAt(0)}
                    </Avatar>
                    
                    <Typography sx={{ fontWeight: "bold", paddingLeft: "10px" }}>
                        {user?.nome}
                    </Typography>
                </Box>
            </Box>

            <Button variant="outlined" color="primary" onClick={handleLogout} sx={{ width: "fit-content" }}>Sair</Button>

            <ModalTweet
                open={openModal}
                onClose={() => setOpenModal(false)}
                onTweet={handleCreateTweet}
            />
        </Box>
    )
}

export default Nav;