import { Avatar, IconButton, Typography } from "@mui/material";
import type { Tweet as TweetModel } from "../../models/tweet.models";
import { ChatBubbleOutlineOutlined, DeleteOutlineOutlined, Favorite, FavoriteBorder } from "@mui/icons-material";
import { Actions, Container, Content, Conversation, Count, Header, Message, ThreadLine, UserInfo } from "./style";
import { useState } from "react";
import ModalTweet from "../ModalTweet";
import { useAppDispatch } from "../../config/data/hooks";
import { createLike, createReply, deleteLike, deleteTweet } from "../../config/data/slices/tweetSlice";
import defaultProfile from "../../assets/default_profile.png"
import { useNavigate } from "react-router-dom";

interface TweetProps {
    tweet: TweetModel;
    isReply?: boolean
}

function Tweet(props: TweetProps) {
    const [openModal, setOpenModal] = useState(false);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    function handleProfile(){
        navigate(`/profile/${props.tweet.idUser}`);
    }

    const user = JSON.parse(localStorage.getItem("user") || ("null"));

    const canDelete = props.tweet.idUser === user?.idUser;

    const isLiked = props.tweet.likes?.some(
        like => like.idUser === user?.idUser
    ) ?? false;

    async function handleReply(message: string) {
        const result = await dispatch(createReply({
            idTweetPai: props.tweet.idTweet,
            mensagem: message
        }));

        if (createReply.fulfilled.match(result)) {
            setOpenModal(false);
        }
    }

    async function handleLike() {
        if (isLiked) {
            await dispatch(deleteLike(props.tweet.idTweet));
        } else {
            await dispatch(createLike(props.tweet.idTweet));
        }
    }

    async function handleDelete() {
        await dispatch(deleteTweet(props.tweet.idTweet));
    }

    return (
        <Conversation>
                {!props.isReply && props.tweet.replies?.length > 0 && (
                    <ThreadLine />
                )}

            <Container className={props.isReply ? "reply" : ""}>
                <Avatar onClick={handleProfile} src={props.tweet.user.img ? props.tweet.user.img : defaultProfile} sx={{ backgroundColor: "#fff", position: "relative", zIndex: "3" }}>
                    {props.tweet.user.nome.charAt(0)}
                </Avatar>

                <Content>
                    <Header>
                        <UserInfo>
                            <Typography onClick={handleProfile} sx={{ fontWeight: "bold" }}>
                                {props.tweet.user.nome}
                            </Typography>

                            <Typography variant="caption" color="#545050">
                                {new Date(props.tweet.dtCriacao).toLocaleString("pt-BR")}
                            </Typography>
                        </UserInfo>
                    </Header>

                    <Message>
                        {props.tweet.mensagem}
                    </Message>

                    <Actions>
                        {!props.isReply && (
                            <Count>
                                <IconButton aria-label="Responder" onClick={() => setOpenModal(true)}>
                                    <ChatBubbleOutlineOutlined />
                                </IconButton>

                                <Typography component="span">
                                    {props.tweet._count.replies}
                                </Typography>
                            </Count>
                        )}

                        <Count>
                            <IconButton aria-label="Curtir" onClick={handleLike}>
                                {isLiked ? (
                                    <Favorite color="error" />
                                ):(
                                    <FavoriteBorder />
                                )}
                            </IconButton>

                            <Typography component="span">
                                {props.tweet._count.likes}
                            </Typography>
                        </Count>

                        {canDelete && (
                            <Count>
                                <IconButton aria-label="Excluir" onClick={handleDelete}>
                                    <DeleteOutlineOutlined />
                                </IconButton>
                            </Count>
                        )}
                    </Actions>
                </Content>
            </Container>

            {!props.isReply && props.tweet.replies?.map((reply) => (
                <Tweet
                    key={reply.idTweet}
                    tweet={reply}
                    isReply
                />
            ))}

            <ModalTweet
                open={openModal}
                onClose={() => setOpenModal(false)}
                onTweet={handleReply}
            />
        </Conversation>
    )
}

export default Tweet;