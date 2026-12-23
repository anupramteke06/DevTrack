import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import AuthProvider from "./context/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Issues from "./pages/Issues";

export default function App() {

    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>

                    <Route
                        path="/login"
                        element={<AuthPage key="login" mode="login" />}
                    />

                    <Route
                        path="/register"
                        element={<AuthPage key="register" mode="register" />}
                    />

                    <Route element={<ProtectedRoute />}>
                        <Route element={<MainLayout />}>

                            <Route index element={<Dashboard />} />

                            <Route path="issues" element={<Issues />} />

                        </Route>
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />

                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}