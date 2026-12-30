import { ArrowBack } from "@mui/icons-material";
import { Box, IconButton, Typography } from "@mui/material";
import { Banner, Container, Header, ProfileAvatar, ProfileInfo } from "./styles";
import defaultProfile from "../../assets/default_profile.png"

function Profile() {
    return (
        <Container>
            <Header>
                <IconButton>
                    <ArrowBack />
                </IconButton>

                <Box>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Perfil de ...                       
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                        0 Tweets
                    </Typography>
                </Box>
            </Header>

            <Banner />

            <ProfileInfo>
                <ProfileAvatar src={defaultProfile} alt="profile" sx={{ width: "90px", height: "90px" }} />

                <Box sx={{ marginTop: "12px" }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        Carregando...
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        @{"Fulano".toLowerCase().replace(/\s+/g, "") ?? ""}
                    </Typography>
                </Box>
            </ProfileInfo>

            <div>
                Tweets
            </div>
        </Container>
    )
}

export default Profile;