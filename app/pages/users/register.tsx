import { NavLink, useNavigate } from "react-router";
import type { User, Role } from "../../models";
import * as userService from '../../services/users.service';
import * as roleService from '../../services/roles.service';
import MyInput from "~/components/my.input";
import { useEffect, useState } from "react";

export default function UserRegisterPage() {
    const newUser: User = {
        name: '',
        username: '',
        password: ''
    }
    let confirmPassword = '';

    const navigate = useNavigate();

    const [roles, setRoles] = useState<Role[]>([]);

    function fetchRoles() {
        roleService.getList().then(list => {
            setRoles(list || []);
        });
    }

    useEffect(() => {
        fetchRoles();
    }, []);

    function register() {
        if (newUser.username !== '' && newUser.password !== '' && newUser.password == confirmPassword && newUser.name !== '') {
            // Here you would typically send the user data to your backend for registration
            alert(`Usuário ${newUser.name} registrado com sucesso!`);

            userService.register(newUser).then(() => {
                navigate('/users');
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
                <MyInput title='Nome' change={value => newUser.name = value} />
                <MyInput title='Username' change={value => newUser.username = value} />
                <MyInput title='Senha' type="password" change={value => newUser.password = value} />
                <MyInput title='Confirmar Senha' type="password" change={value => confirmPassword = value} />
                <div className="div-input">
                    <label htmlFor="roles">Roles</label>
                    <select
                        multiple
                        id="roles"
                        name="roles"
                        onChange={(e) => {
                            const selected = Array.from(e.currentTarget.selectedOptions, opt => String(opt.value));
                            (newUser as any).roles = selected;
                        }}
                    >
                        {roles.map(role => (
                            <option key={role.id} value={role.name}>{role.name}</option>
                        ))}
                    </select>
                </div>

            </main>
            <footer>
                <button onClick={register}>Cadastrar</button>
                <button type="button" onClick={() => navigate(-1)}>Voltar</button>
            </footer>
        </div>
    )
}