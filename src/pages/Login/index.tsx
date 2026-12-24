import { Card } from "@mui/material";
import Form from "../../components/Form";
import Sidebar from "../../components/Sidebar";
import { Container } from "./styles";

function Login() {
    return (
        <Container>
            <Card sx={{ display: 'flex', flexDirection: 'row', width: '100%', borderRadius: '12px', maxWidth: '900px', minHeight: '400px' }}>
                <Sidebar />
                <Form />
            </Card>
        </Container>
    )
}

export default Login;