import { NavLink, useNavigate } from "react-router";
import { login } from "../services/auth.service";
import MyInput from "~/components/my.input";
import { useState } from "react";

export default function LoginPage() {

    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    function signIn(e?: React.MouseEvent<HTMLButtonElement>) {
        e?.preventDefault();
        login(username, password).then(logged => {
            if (logged == true) {
                navigate('/users');
            } else {
                alert('Login/senha inválidos');
            }
        });
    }
    return (
        <div className="page">
            <header>
                <h3>Página de Acesso</h3>
            </header>
            <main>
                <MyInput title="Login" value={username} change={setUsername} />
                <MyInput title="Senha" type="password" value={password} change={setPassword} />
            </main>
            <footer>
                <button type="button" onClick={signIn}>Entrar</button>
                <NavLink to="/users/register">Registrar</NavLink>
            </footer>
        </div>
    )
}