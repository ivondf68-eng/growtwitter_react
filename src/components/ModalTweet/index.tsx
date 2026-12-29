import { Close } from "@mui/icons-material";
import { Button, Dialog, DialogContent, IconButton, TextField } from "@mui/material";
import { useState } from "react";
import { Footer } from "./styles";

interface ModalTweetProps {
    open: boolean;
    onClose: () => void;
    onTweet: (message: string) => void;
}

function ModalTweet(props: ModalTweetProps) {
    const [message, setMessage] = useState("");

    function handleClose() {
        setMessage("");
        props.onClose();
    }

    function handleTweet() {
        if (!message.trim()) return;

        props.onTweet(message);
        setMessage("");
    }

    return (
        <Dialog
            open={props.open}
            onClose={handleClose}
        >
            <DialogContent sx={{ padding: "8px" }} >
                <IconButton
                    aria-label="Fechar"
                    onClick={handleClose}
                    size="small"
                >
                    <Close />
                </IconButton>

                <TextField sx={{padding: "8px", height: "150px", flex: "1" }}
                    multiline
                    fullWidth
                    variant="standard"
                    placeholder="O que está acontecendo?"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    slotProps={{
                        input: {
                            disableUnderline: true
                        }
                    }}
                />

                <Footer>
                    <Button
                        variant="contained"
                        onClick={handleTweet}
                        sx={{
                            margin: "10px",
                            backgroundColor: "#2196e8",
                            borderRadius: "20px",
                            textTransform: "none",
                            padding: "6px 22px",
                            "&:hover": {
                                backgroundColor: "#1976d2"
                            }
                        }}
                    >
                        Tweetar
                    </Button>
                </Footer>
            </DialogContent>
        </Dialog>
    );
}

export default ModalTweet;