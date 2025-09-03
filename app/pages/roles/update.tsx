import { NavLink, useNavigate, useParams } from "react-router";
import type { Role } from "../../models";
import * as roleService from '../../services/roles.service';
import MyInput from "~/components/my.input";
import { useEffect, useState } from "react";

export default function RoleUpdatePage() {
    let params = useParams();
    const [role, setRole] = useState<Role | null>(null);

    const navigate = useNavigate();

    function fetchRoles() {
        roleService.getById(params.id!).then(role => {
            setRole(role ?? null);
        });
    }

    useEffect(() => {
        fetchRoles();
    }, []);

    function update() {
        if (!role) return;
        roleService.update?.(role).then(() => navigate('/roles'));
    }

    return (
        <div className="page">
            <header>
                <h3>Registrar Usuário</h3>
            </header>
            <main>
                {role && (
                    <MyInput
                        title='Role'
                        value={role.name}
                        change={value => setRole(prev => (prev ? { ...prev, name: value } : prev))}
                        readOnly={true}
                    />
                )}
                {role && (
                    <MyInput
                        title='Descrição'
                        value={role.description}
                        change={value => setRole(prev => (prev ? { ...prev, description: value } : prev))}
                    />
                )}
            </main>
            <footer>
                <button onClick={update}>Atualizar</button>
                <button type="button" onClick={() => navigate(-1)}>Voltar</button>
            </footer>
        </div>
    )
}