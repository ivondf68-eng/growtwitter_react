import { Avatar, IconButton, Typography } from "@mui/material";
import type { Tweet as TweetModel } from "../../models/tweet.models";
import { ChatBubbleOutlineOutlined, DeleteOutlineOutlined, FavoriteBorder } from "@mui/icons-material";
import { Actions, Container, Content, Conversation, Count, Header, Message, ThreadLine, UserInfo } from "./style";
import { useState } from "react";
import ModalTweet from "../ModalTweet";
import { useAppDispatch } from "../../config/data/hooks";
import { createReply } from "../../config/data/slices/tweetSlice";

interface TweetProps {
    tweet: TweetModel;
    isReply?: boolean
}

function Tweet(props: TweetProps) {
    const [openModal, setOpenModal] = useState(false);
    const dispatch = useAppDispatch();

    async function handleReply(message: string) {
        const result = await dispatch(createReply({
            idTweetPai: props.tweet.idTweet,
            mensagem: message
        }));

        if (createReply.fulfilled.match(result)) {
            setOpenModal(false);
        }
    }

    return (
        <Conversation>
                {!props.isReply && props.tweet.replies?.length > 0 && (
                    <ThreadLine />
                )}

            <Container className={!props.isReply && props.tweet.replies?.length > 0 ? "has-replies" : ""}>
                <Avatar src={props.tweet.user.img} sx={{ backgroundColor: "#fff", position: "relative", zIndex: "3" }}>
                    {props.tweet.user.nome.charAt(0)}
                </Avatar>

                <Content>
                    <Header>
                        <UserInfo>
                            <Typography sx={{ fontWeight: "bold" }}>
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
                            <IconButton aria-label="Curtir">
                                <FavoriteBorder />
                            </IconButton>

                            <Typography component="span">
                                {props.tweet._count.likes}
                            </Typography>
                        </Count>

                        <Count>
                            <IconButton aria-label="Excluir">
                                <DeleteOutlineOutlined />
                            </IconButton>
                        </Count>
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