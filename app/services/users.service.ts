import type { User } from "~/models";
import { getLoggedUser } from "./auth.service";

const URL_BASE = 'http://localhost:3030/users';

export async function getList() {
    const user = getLoggedUser();
    const response = await fetch(URL_BASE, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user?.token}`
        },
    });

    if (response.status === 200) {
        const data: User[] = await response.json();
        return data;
    }

    return null;
}

export async function register(user: User) {
    const logged = getLoggedUser();
    const response = await fetch(URL_BASE, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${logged?.token}`
        },
        body: JSON.stringify(user)
    });

    if (response.status === 200) {
        return true;
    } else if (response.status === 401) {
        return false;
    } else {
        return null;
    }
}

export async function remove(id: number) {
    const logged = getLoggedUser();
    const response = await fetch(`${URL_BASE}/${id}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${logged?.token}`
        }
    });

    if (response.status === 200) {
        return await response.json();
    } else {
        return null;
    }
}

export async function update(user: User) {
    const logged = getLoggedUser();
    const response = await fetch(`${URL_BASE}/${user.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${logged?.token}`
        },
        body: JSON.stringify(user)
    });

    if (response.status !== 200) {
        throw Error(response.statusText);
    }
}

export async function getById(id: string) {
    const user = getLoggedUser();
    const response = await fetch(`${URL_BASE}/${id}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user?.token}`
        }
    });

    if (response.status === 200) {
        const data: User = await response.json();
        return data;
    } if (response.status === 401) {
        return false;
    } else {
        return null;
    }
}