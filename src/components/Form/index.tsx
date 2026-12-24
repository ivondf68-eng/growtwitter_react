import { Button } from "@mui/material";


function Form() {
    return (
        <form>
            <h2>Entrar no Growtwitter</h2>

            <div>
                <label htmlFor="username">Username</label>
                <input type="text" name="username" />
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input type="password" name="password" />
            </div>

            <Button variant="contained">Entrar</Button>
        </form>
    )
}

export default Form;