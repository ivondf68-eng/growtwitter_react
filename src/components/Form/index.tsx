import { Button } from "@mui/material";
import { Container, Field, Input, Label } from "./styles";
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ModalLoading from "../ModalLoading";
import ModalAlert from "../ModalAlert";
import { useAppDispatch, useAppSelector } from "../../config/data/hooks";
import { login } from "../../config/data/slices/authSlice";

function Form() {
    const username = useRef<HTMLInputElement>(null);
    const password = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const { loading } = useAppSelector((state) => state.auth);

    const [alert, setAlert] = useState({
        open: false,
        message: ""
    });

    async function handleLogin(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();

        const email = username.current?.value;
        const senha = password.current?.value;

        if(!email || !senha){            
            setAlert({
                open: true,
                message: "Fields not provided (username and password)"
            })
            return;
        }

        const result = await dispatch(login({ email, senha }));

        if (login.fulfilled.match(result)) {
            navigate("/");
        } else {
            setAlert({
                open: true,
                message: "Invalid username or password"
            });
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