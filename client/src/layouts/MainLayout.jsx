import { NavLink, Outlet } from "react-router-dom";
import {
    Bug,
    LayoutDashboard,
    ListTodo,
    LogOut
} from "lucide-react";

import { useAuth } from "../context/authContext";

export default function MainLayout() {

    const { user, logout } = useAuth();

    const navClass = ({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
            isActive
                ? "bg-indigo-600 text-white"
                : "text-slate-400 hover:bg-slate-800"
        }`;

    return (
        <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr]">

            <aside className="bg-slate-950 p-5 text-white lg:flex lg:min-h-screen lg:flex-col">

                <div className="mb-8 flex items-center gap-3">
                    <Bug size={28} className="text-indigo-400" />
                    <span className="text-xl font-bold">DevTrack</span>
                </div>

                <nav className="flex gap-2 lg:flex-col">

                    <NavLink to="/" end className={navClass}>
                        <LayoutDashboard size={18} />
                        Dashboard
                    </NavLink>

                    <NavLink to="/issues" className={navClass}>
                        <ListTodo size={18} />
                        Issues
                    </NavLink>

                </nav>

                <div className="mt-8 border-t border-slate-800 pt-5 lg:mt-auto">

                    <p className="truncate font-semibold">{user.name}</p>

                    <p className="truncate text-xs text-slate-400">
                        {user.email}
                    </p>

                    <button
                        onClick={logout}
                        className="mt-4 flex items-center gap-3 text-sm text-slate-400 hover:text-white"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>

            </aside>

            <main className="min-w-0 p-5 lg:p-10">
                <Outlet />
            </main>

        </div>
    );
}