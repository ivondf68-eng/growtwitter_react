import { Button } from "@mui/material";
import { Container, Field, Input, Label } from "./styles";


function Form() {
    return (
        <Container>
            <h2>Entrar no Growtwitter</h2>

            <Field>
                <Label htmlFor="username">Username</Label>
                <Input type="text" name="username" />
            </Field>

            <Field>
                <Label htmlFor="password">Password</Label>
                <Input type="password" name="password" />
            </Field>

            <Button variant="contained" sx={{textTransform: 'none', backgroundColor: '#2196e8', borderRadius: '10px'}} >Entrar</Button>
        </Container>
    )
}

export default Form;