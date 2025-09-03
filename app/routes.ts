import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("pages/login.tsx"),
    route('users', "pages/users/list.tsx"),
    route('users/register', "pages/users/register.tsx"),
    route('users/:id/update', "pages/users/update.tsx"),
    route('roles', "pages/roles/list.tsx"),
    route('roles/register', "pages/roles/register.tsx"),
    route('roles/:id/update', "pages/roles/update.tsx"),
] satisfies RouteConfig;
