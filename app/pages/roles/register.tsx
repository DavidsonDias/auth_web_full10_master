import { NavLink, useNavigate } from "react-router";
import type { Role } from "../../models";
import * as roleService from '../../services/roles.service';
import MyInput from "~/components/my.input";

export default function RoleRegisterPage() {
    const newRole: Role = {
        id: 0,
        name: '',
        description: ''
    }
    let confirmPassword = '';

    const navigate = useNavigate();

    function register() {
        if (newRole.name !== '' && newRole.description !== '') {
            // Here you would typically send the user data to your backend for registration
            alert(`Role ${newRole.name} registrada com sucesso!`);
            roleService.register(newRole).then(() => {
                navigate('/roles');
            });

        } else {
            alert('Campos vazios ou inválidos. Verifique os dados e tente novamente.');
            return;
        }
    }

    return (
        <div className="page">
            <header>
                <h3>Registrar Usuário</h3>
            </header>
            <main>
                <MyInput title='Role' change={value => newRole.name = value} />
                <MyInput title='Descrição' change={value => newRole.description = value} />
            </main>
            <footer>
                <button onClick={register}>Cadastrar</button>
                <button type="button" onClick={() => navigate(-1)}>Voltar</button>
            </footer>
        </div>
    )
}