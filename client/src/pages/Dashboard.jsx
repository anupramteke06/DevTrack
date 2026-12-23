import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Layers,
    CircleAlert,
    Clock,
    CircleCheck,
    Plus
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/authContext";

export default function Dashboard() {

    const { user } = useAuth();

    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {

        const controller = new AbortController();

        api.get("/dashboard/stats", {
            signal: controller.signal
        })
            .then(response => setStats(response.data.stats))
            .catch(err => {
                if (err.code !== "ERR_CANCELED") {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load dashboard."
                    );
                }
            });

        return () => controller.abort();

    }, []);

    const cards = [
        { label: "Total issues", key: "total", icon: Layers, color: "text-indigo-600" },
        { label: "Open", key: "open", icon: CircleAlert, color: "text-red-600" },
        { label: "In progress", key: "inProgress", icon: Clock, color: "text-amber-600" },
        { label: "Resolved", key: "resolved", icon: CircleCheck, color: "text-green-600" }
    ];

    const colors = {
        Critical: "bg-red-500",
        High: "bg-orange-500",
        Medium: "bg-amber-400",
        Low: "bg-green-500"
    };

    return (
        <div>

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="mt-2 text-slate-500">
                        Welcome back, {user.name.split(" ")[0]}.
                    </p>
                </div>

                <Link
                    to="/issues?new=1"
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white"
                >
                    <Plus size={18} /> New issue
                </Link>

            </div>

            {error && <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}

            {!stats && !error && <p>Loading statistics...</p>}

            {stats && (
                <>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                        {cards.map(card => {

                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.key}
                                    className="rounded-xl border border-slate-200 bg-white p-5"
                                >
                                    <Icon className={card.color} size={24} />
                                    <p className="mt-5 text-sm text-slate-500">{card.label}</p>
                                    <p className="mt-2 text-4xl font-bold">{stats[card.key]}</p>
                                </div>
                            );
                        })}

                    </div>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">

                        <h2 className="mb-6 text-xl font-bold">
                            Issues by priority
                        </h2>

                        {["Critical", "High", "Medium", "Low"].map(priority => {

                            const count = stats.byPriority[priority] || 0;

                            const percentage = stats.total
                                ? (count / stats.total) * 100
                                : 0;

                            return (
                                <div key={priority} className="mb-5">

                                    <div className="mb-2 flex justify-between text-sm">
                                        <span>{priority}</span>
                                        <span>{count}</span>
                                    </div>

                                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                        <div
                                            className={`h-full rounded-full ${colors[priority]}`}
                                            style={{ width: `${percentage}%` }}
                                        />
                                    </div>

                                </div>
                            );
                        })}

                    </div>
                </>
            )}

        </div>
    );
}