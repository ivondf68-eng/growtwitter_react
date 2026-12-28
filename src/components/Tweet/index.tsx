import { Avatar, IconButton, Typography } from "@mui/material";
import type { Tweet as TweetModel } from "../../models/tweet.models";
import { ChatBubbleOutlineOutlined, DeleteOutlineOutlined, FavoriteBorder } from "@mui/icons-material";
import { Actions, Container, Content, Count, Header, Message, UserInfo } from "./style";

interface TweetProps {
    tweet: TweetModel;
}

function Tweet(props: TweetProps) {
    return (
        <Container>
            <Avatar src={props.tweet.user.img}>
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
                    <Count>
                        <IconButton aria-label="Responder">
                            <ChatBubbleOutlineOutlined />
                        </IconButton>

                        <Typography component="span">
                            {props.tweet._count.replies}
                        </Typography>
                    </Count>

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
    )
}

export default Tweet;