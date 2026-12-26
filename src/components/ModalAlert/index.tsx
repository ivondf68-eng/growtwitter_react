import { Dialog, DialogContent, Typography } from "@mui/material"
import { Container } from "./styles"
import { GppBad } from "@mui/icons-material" 

interface ModalAlertProps {
    open: boolean,
    message: string
}

function ModalAlert(props: ModalAlertProps){
    return (
        <Dialog open={props.open}>
            <DialogContent>
                <Container>
                    <GppBad />

                    <Typography variant="h5" sx={{ fontWeight: 'bold', margin: '12px' }}>
                        Atenção
                    </Typography>

                    <Typography>
                        {props.message}
                    </Typography>
                </Container>
            </DialogContent>
        </Dialog>
    )
}

export default ModalAlert;