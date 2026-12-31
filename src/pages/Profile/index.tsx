import { ArrowBack } from "@mui/icons-material";
import { Box, Button, IconButton, Typography } from "@mui/material";
import { Banner, Container, Header, ProfileAvatar, ProfileInfo } from "./styles";
import defaultProfile from "../../assets/default_profile.png"
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../config/data/hooks";
import { useEffect } from "react";
import { createFollow, deleteFollow, fetchUserById } from "../../config/data/slices/userSlice";
import Tweet from "../../components/Tweet";
import ModalLoading from "../../components/ModalLoading";

function Profile() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const loggedUser = useAppSelector((state) => state.auth.user);

    const { user, tweets, loading, error } = useAppSelector(
        (state) => state.user
    );

    const { idUser } = useParams();

    const loggedUserId = loggedUser ? JSON.parse(loggedUser).idUser : null;

    const userId = idUser ?? loggedUserId;

    useEffect(() => {
        if (userId) {
            dispatch(fetchUserById(userId));
        }
    }, [dispatch, userId]);

    function handleFollow() {
        if (!user){
            return;
        }

        if (user.isFollowing) {
            dispatch(deleteFollow(user.idUser));
        } else {
            dispatch(createFollow(user.idUser));
        }
    }

    return (
        <Container>
            <ModalLoading open={loading} />
            <Header>
                <IconButton onClick={() => navigate("/")}>
                    <ArrowBack />
                </IconButton>

                <Box>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        {user?.nome ?? "Perfil"}                      
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                        {tweets.length} Tweets
                    </Typography>
                </Box>
            </Header>

            <Banner />

            <ProfileInfo>
                <ProfileAvatar src={user?.img ?? defaultProfile} alt={user?.nome ?? "profile"} sx={{ width: "90px", height: "90px" }} />

                <Box sx={{ marginTop: "12px" }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                        {user?.nome ?? "Carregando..."}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        @{user?.nome.toLowerCase().replace(/\s+/g, "") ?? ""}
                    </Typography>
                </Box>

                {user && user?.idUser !== loggedUserId &&(
                    <Button onClick={handleFollow} disabled={loading} variant="contained" color="primary" sx={{ marginTop: "5px", borderRadius: "16px" }}>{user.isFollowing ? "Unfollow" : "Follow"}</Button>
                )}

            </ProfileInfo>

            {loading ? (
                <Typography sx={{ padding: 2 }}>
                    Carregando Tweets...
                </Typography>
            ) :
            error ? (
                <Typography color="error" sx={{ padding: 2}}>
                    {error}
                </Typography>
            ) : tweets.length === 0 ? (
                <Typography sx={{ padding: 2 }}>
                    {"Este usuário ainda não publicou nenhum Tweet."}
                </Typography>
            ) : (
                tweets.map((tweet) => (
                    <Tweet key={tweet.idTweet} tweet={tweet} />
                ))
            )}
        </Container>
    );
}

export default Profile;