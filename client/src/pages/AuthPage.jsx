import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Bug, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/authContext";

export default function AuthPage({ mode }) {

    const isRegister = mode === "register";

    const { user, login, register } = useAuth();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {

        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isRegister) {
                await register(form);
            } else {
                await login({
                    email: form.email,
                    password: form.password
                });
            }

        } catch (err) {
            setError(
                err.response?.data?.errors?.[0]?.message ||
                err.response?.data?.message ||
                "Unable to connect. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="grid min-h-screen lg:grid-cols-2">

            <section className="hidden bg-slate-950 p-16 text-white lg:flex lg:flex-col lg:justify-center">

                <div className="mb-12 flex items-center gap-3">
                    <Bug size={34} className="text-indigo-400" />
                    <span className="text-3xl font-bold">DevTrack</span>
                </div>

                <h1 className="max-w-lg text-5xl font-bold leading-tight">
                    Build better software, one issue at a time.
                </h1>

                <p className="mt-6 max-w-md text-lg text-slate-400">
                    Track bugs, prioritize improvements and manage
                    your development workflow in one workspace.
                </p>

                <div className="mt-10 flex items-center gap-3 text-indigo-300">
                    <ShieldCheck />
                    Your personal development workspace
                </div>

            </section>

            <section className="flex items-center justify-center p-6">

                <div className="w-full max-w-md">

                    <div className="mb-8 flex items-center gap-2 lg:hidden">
                        <Bug className="text-indigo-600" />
                        <span className="text-xl font-bold">DevTrack</span>
                    </div>

                    <h2 className="text-3xl font-bold">
                        {isRegister ? "Create your account" : "Welcome back"}
                    </h2>

                    <p className="mt-2 text-slate-500">
                        {isRegister
                            ? "Start managing your software issues."
                            : "Sign in to your DevTrack workspace."}
                    </p>

                    {error && (
                        <div role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                        {isRegister && (
                            <label className="block text-sm font-medium">
                                Full name
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    minLength={2}
                                    maxLength={50}
                                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"
                                />
                            </label>
                        )}

                        <label className="block text-sm font-medium">
                            Email address
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"
                            />
                        </label>

                        <label className="block text-sm font-medium">
                            Password
                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                required
                                minLength={8}
                                autoComplete={isRegister ? "new-password" : "current-password"}
                                className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"
                            />
                        </label>

                        <button
                            disabled={loading}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 p-3 font-semibold text-white hover:bg-indigo-700"
                        >
                            {loading
                                ? "Please wait..."
                                : isRegister ? "Create account" : "Sign in"}
                            <ArrowRight size={18} />
                        </button>

                    </form>

                    <p className="mt-6 text-center text-sm text-slate-500">

                        {isRegister ? "Already have an account? " : "New to DevTrack? "}

                        <Link
                            to={isRegister ? "/login" : "/register"}
                            className="font-semibold text-indigo-600"
                        >
                            {isRegister ? "Sign in" : "Create account"}
                        </Link>

                    </p>

                </div>

            </section>

        </div>
    );
}