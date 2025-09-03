import { useEffect, useState } from "react";

import { NavLink, useNavigate } from "react-router";
import UserItem from "~/components/user.items";
import type { Role, User } from "~/models";
import * as userService from "~/services/users.service";
import * as roleService from "~/services/roles.service";

export default function listUserPage() {

    function fetchUsers() {
        userService.getList().then(list => {
            setUsers(list || []);
        });
    }
    const [users, setUsers] = useState<User[]>([]);

    function fetchRoles() {
        roleService.getList().then(list => {
            setRoles(list || []);
        });
    }
    const [roles, setRoles] = useState<Role[]>([]);

    const navigate = useNavigate();
    useEffect(() => {
        fetchUsers();
        fetchRoles();
    }, []);

    function update(user: User) {
        // Navigate to the update page when clicking Edit
        navigate(`/users/${user.id}/update`);
    }

    function remove(user: User) {
        userService.remove(user.id!).then(result => {
            if (result) {
                fetchUsers();
            } else if (result === false) {
                alert('Usuário não Encontrado');
            } else {
                navigate('/login');
            }
        })
    }

    return (
        <div className="page">
            <header>
                <h3>Listagem de Usuários</h3>
            </header>
            <main style={{ alignItems: 'flex-start' }}>
                <NavLink to="/users/register">Adicionar Usuário</NavLink>
                <br />
                {users.map(user =>
                    <UserItem key={user.id} user={user} remove={remove} update={update} />
                )}
            </main>
            <footer>
                Temos {users.length} usuários cadastrados.
            </footer>
        </div>
    )
}