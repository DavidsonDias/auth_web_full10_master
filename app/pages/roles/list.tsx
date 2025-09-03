import { useEffect, useState } from "react";

import { NavLink, useNavigate } from "react-router";
import RoleItem from "~/components/role.items";
import UserItem from "~/components/user.items";
import type { Role } from "~/models";
import * as roleService from "~/services/roles.service";

export default function listRolePage() {

    function fetchRoles() {
        roleService.getList().then(list => {
            setRoles(list || []);
        });
    }
    const [roles, setRoles] = useState<Role[]>([]);

    const navigate = useNavigate();

    useEffect(() => {
        fetchRoles();
    }, []);

    function update(role: Role) {
        // Navigate to the update page when clicking Edit
        navigate(`/roles/${role.id}/update`);
    }

    function remove(role: Role) {
        roleService.remove(role.id!).then(result => {
            if (result) {
                fetchRoles();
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
                <h3>Listagem de Roles</h3>
            </header>
            <main style={{ alignItems: 'flex-start' }}>
                <NavLink to="/roles/register">Adicionar Role</NavLink>
                <br />
                {roles.map(role =>
                    <RoleItem key={role.id} role={role} remove={remove} update={update} />
                )}
            </main>
            <footer>
                Temos {roles.length} roles cadastrados.
            </footer>
        </div>
    )
}