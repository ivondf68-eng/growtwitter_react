import { ArrowBack } from "@mui/icons-material";
import { Box, IconButton, Typography } from "@mui/material";
import { Banner, Container, Header, ProfileAvatar, ProfileInfo } from "./styles";
import defaultProfile from "../../assets/default_profile.png"
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../config/data/hooks";
import { useEffect } from "react";
import { fetchUserById, filterUserTweets } from "../../config/data/slices/userSlice";
import { fetchTweets } from "../../config/data/slices/tweetSlice";
import Tweet from "../../components/Tweet";

function Profile() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const loggedUser = useAppSelector((state) => state.auth.user);
    const feedTweets = useAppSelector((state) => state.tweets.tweets);

    const { user, tweets, error, message } = useAppSelector(
        (state) => state.user
    );

    const idUser = loggedUser ? JSON.parse(loggedUser).idUser : null;

    useEffect(() => {
        if (idUser) {
            dispatch(fetchUserById(idUser));
            dispatch(fetchTweets());
        }
    }, [dispatch, idUser]);

    useEffect(() => {
        if (idUser) {
            const userTweets = feedTweets.filter(
                (tweet) => tweet.idUser === idUser
            );

            dispatch(filterUserTweets(userTweets));
        }
    }, [dispatch, feedTweets, idUser]);

    return (
        <Container>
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
            </ProfileInfo>

            {error ? (
                <Typography color="error" sx={{ padding: 2}}>
                    {error}
                </Typography>
            ) : tweets.length === 0 ? (
                <Typography sx={{ padding: 2 }}>
                    {message ?? "Este usuário ainda não publicou nenhum Tweet."}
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