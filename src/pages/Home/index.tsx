import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../config/data/hooks";
import { fetchTweets } from "../../config/data/slices/tweetSlice";
import ModalLoading from "../../components/ModalLoading";
import { Typography } from "@mui/material";
import Tweet from "../../components/Tweet";
import { Header } from "./styles";

function Home(){
    const dispatch = useAppDispatch();

    const { tweets, loading, error, message } = useAppSelector(
        (state) => state.tweets
    );

    useEffect(() => {
        dispatch(fetchTweets());
    }, [dispatch]);

    return (
        <>
            <Header>
                <Typography variant="h1" sx={{ fontWeight: "bold", fontSize: "20px" }}>Página Inicial</Typography>
            </Header>

            <ModalLoading open={loading} />

            {error ? (
                <Typography color="error" sx={{ padding: 2 }}>
                    {error}
                </Typography>
            ) : tweets.length === 0 ? (
                <Typography sx={{ padding: 2 }}>
                    {message ?? "Nenhum tweet encontrado."}
                </Typography>
            ) : (
                tweets.map((tweet) => (
                    <Tweet key={tweet.idTweet} tweet={tweet} />
                ))
            )}
        </>
    )
}

export default Home;