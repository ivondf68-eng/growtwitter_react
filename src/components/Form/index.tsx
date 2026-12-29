import { Button } from "@mui/material";
import { Container, Field, Input, Label } from "./styles";
import { api } from "../../config/services/api.service";
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ModalLoading from "../ModalLoading";
import ModalAlert from "../ModalAlert";

interface LoginResponse {
    code: number;
    message: string;
    data: string;
    user: {
        idUser: string;
        nome: string;
    };
}


function Form() {
    const username = useRef<HTMLInputElement>(null);
    const password = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [alert, setAlert] = useState({
        open: false,
        message: ""
    });

    async function handleLogin(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        const email = username.current?.value;
        const senha = password.current?.value;


        try {
            setLoading(true);

            if(!email || !senha){
                setLoading(true);
                
                setAlert({
                    open: true,
                    message: "Fields not provided (username and password)"
                })
                return;
            }

            const response = await api.post<LoginResponse>("/login", {
                email,
                senha
            });

            console.log("Resposta do login:", response.data);

            const { data: token, user } = response.data;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            navigate("/");

        } catch(error){
            if (axios.isAxiosError(error) && error.response) {
                setAlert({
                    open: true,
                    message: "Invalid username or password"
                });
            } else if (error instanceof Error) {
                setAlert({
                    open: true,
                    message: error.message
                });
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Container onSubmit={handleLogin}>
                <h2>Entrar no Growtwitter</h2>

                <Field>
                    <Label htmlFor="username">Username</Label>
                    <Input type="text" ref={username} />
                </Field>

                <Field>
                    <Label htmlFor="password">Password</Label>
                    <Input type="password" ref={password} />
                </Field>

                <Button type="submit" variant="contained" sx={{textTransform: 'none', backgroundColor: '#2196e8', borderRadius: '10px'}} >Entrar</Button>
            </Container>

            <ModalLoading open={loading} />

            <ModalAlert 
                open={alert.open} 
                message={alert.message}
            />
        </>
    )
}

export default Form;