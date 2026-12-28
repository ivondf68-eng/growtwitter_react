import { Avatar, IconButton, Typography } from "@mui/material";
import type { Tweet } from "../../models/tweet.models";
import { ChatBubbleOutlineOutlined, DeleteOutlineOutlined, FavoriteBorder } from "@mui/icons-material";
import { Actions, Container, Content, Count, Header, Message, UserInfo } from "./style";

function Tweet() {
    return (
        <Container>
            <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb">
                Growdev
            </Avatar>

            <Content>
                <Header>
                    <UserInfo>
                        <Typography sx={{ fontWeight: "bold" }}>
                            Growdev
                        </Typography>

                        <Typography variant="caption" color="#545050">
                            {new Date(2026-12-28).toLocaleString("pt-BR")}
                        </Typography>
                    </UserInfo>
                </Header>

                <Message>
                    Teste
                </Message>

                <Actions>
                    <Count>
                        <IconButton aria-label="Responder">
                            <ChatBubbleOutlineOutlined />
                        </IconButton>

                        <Typography component="span">
                            0
                        </Typography>
                    </Count>

                    <Count>
                        <IconButton aria-label="Curtir">
                            <FavoriteBorder />
                        </IconButton>

                        <Typography component="span">
                            0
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