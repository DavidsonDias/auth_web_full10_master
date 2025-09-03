import type React from "react"
import type { Role } from "~/models"

type Props = {
    role: Role
    remove: (role: Role) => void
    update: (role: Role) => void
}

export default function RoleItem({ role, remove, update }: Props) {
    return (
        <div style={container}>
            <div>{role.id}</div>
            <div>{role.name}</div>
            <div>({role.description})</div>
            <div>
                <button style={editButton} onClick={() => update(role)}>Editar</button>
                <button style={removeButton} onClick={() => remove(role)}>Remover</button>
            </div>
        </div>
    )
}

const container: React.CSSProperties = {
    height: 70,
    width: '100%',
    display: 'flex',
    paddingLeft: 10,
    paddingRight: 10,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontSize: 20
}

const editButton: React.CSSProperties = {
    border: '1px solid cyan',
    color: 'cyan',
    borderRadius: 4,
    padding: '5px 10px',
    fontSize: 16,
    marginRight: 10,
    cursor: 'pointer',
}

const removeButton: React.CSSProperties = {
    border: '1px solid cyan',
    color: 'red',
    borderRadius: 4,
    padding: '5px 10px',
    fontSize: 16,
    cursor: 'pointer',
}