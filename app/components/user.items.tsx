import type React from "react"
import type { User } from "~/models"

type Props = {
    user: User
    remove: (user: User) => void
    update: (user: User) => void
}

export default function UserItem({ user, remove, update }: Props) {
    return (
        <div style={container}>
            <div>{user.id}</div>
            <div>{user.name}</div>
            <div>({user.username})</div>
            <div>({user.roles?.join(", ")})</div>
            <div>
                <button style={editButton} onClick={() => update(user)}>Editar</button>
                <button style={removeButton} onClick={() => remove(user)}>Remover</button>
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