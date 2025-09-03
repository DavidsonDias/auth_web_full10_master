export interface User {
    name: string;
    username: string;
    password?: string;
    id?: number;
    roles?: string[];
    token?: string;
}

export interface Role {
    id: number,
    name: string,
    description: string
}