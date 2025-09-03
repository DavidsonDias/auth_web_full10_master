import { NavLink, useNavigate, useParams } from "react-router";
import type { Role, User } from "../../models";
import * as userService from '../../services/users.service';
import * as roleService from '../../services/roles.service';
import MyInput from "~/components/my.input";
import { useEffect, useState } from "react";

export default function UserUpdatePage() {
    let params = useParams();
    const [user, setUser] = useState<User | null>(null);
    const [roles, setRoles] = useState<Role[]>([]);

    const navigate = useNavigate();

    function fetchUsers() {
        userService.getById(params.id!).then(user => {
            setUser(user ?? null);
        });
    }


    function fetchRoles() {
        roleService.getList().then(list => setRoles(list || []));
    }

    useEffect(() => {
        fetchUsers();
        fetchRoles();
    }, []);

    function update() {
        if (!user) return;
        userService.update?.(user).then(() => navigate('/users'));
    }

    return (
        <div className="page">
            <header>
                <h3>Registrar Usuário</h3>
            </header>
            <main>
                {user && (
                    <MyInput
                        title='Username'
                        value={user.username}
                        change={value => setUser(prev => (prev ? { ...prev, username: value } : prev))}
                        readOnly={true}
                    />
                )}
                {user && (
                    <MyInput
                        title='Nome'
                        value={user.name}
                        change={value => setUser(prev => (prev ? { ...prev, name: value } : prev))}
                    />
                )}
                {user && (
                    <div className="div-input">
                        <label htmlFor="roles">Roles</label>
                        <select
                            id="roles"
                            name="roles"
                            multiple
                            size={Math.min(8, roles.length || 4)}
                            value={user.roles ?? []} // expecting string[] of role names
                            onChange={(e) => {
                                const selected = Array.from(e.currentTarget.selectedOptions, opt => opt.value);
                                setUser(prev => (prev ? { ...prev, roles: selected } : prev));
                            }}
                        >
                            {roles.map(role => (
                                <option key={role.id} value={role.name}>{role.name}</option>
                            ))}
                        </select>
                    </div>
                )}
            </main>
            <footer>
                <button onClick={update}>Atualizar</button>
                <button type="button" onClick={() => navigate(-1)}>Voltar</button>
            </footer>
        </div>
    )
}