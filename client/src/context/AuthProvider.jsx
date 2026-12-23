import { useState, useEffect } from "react";
import { AuthContext } from "./authContext";
import api from "../services/api";

export default function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        let active = true;

        const loadUser = async () => {
            try {
                const token = sessionStorage.getItem(
                    "devtrack_token"
                );

                if (token) {
                    const response = await api.get("/auth/me");

                    if (active) {
                        setUser(response.data.user);
                    }
                }
            } catch {
                if (active) {
                    sessionStorage.removeItem("devtrack_token");
                    setUser(null);
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadUser();

        return () => {
            active = false;
        };

    }, []);

    const authenticate = async (endpoint, data) => {

        const response = await api.post(endpoint, data);

        sessionStorage.setItem(
            "devtrack_token",
            response.data.token
        );

        setUser(response.data.user);
    };

    const login = (data) => authenticate("/auth/login", data);

    const register = (data) => authenticate("/auth/register", data);

    const logout = () => {
        sessionStorage.removeItem("devtrack_token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ user, loading, login, register, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}