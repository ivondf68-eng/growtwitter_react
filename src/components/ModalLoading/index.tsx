import { CircularProgress, Dialog, DialogContent, Typography } from "@mui/material";
import { Container } from "./styles";

interface ModalLoadingProps {
    open: boolean
} 

function ModalLoading(props: ModalLoadingProps) {
    return (
        <Dialog open={props.open}>
            <DialogContent>
                <Container>
                    <CircularProgress />

                    <Typography variant="h5" sx={{ fontWeight: 'bold', margin: '12px' }}>
                        Aguarde
                    </Typography>

                    <Typography>
                        Estamos processando a sua requisição
                    </Typography>
                </Container>
            </DialogContent>
        </Dialog>
    )
}

export default ModalLoading;