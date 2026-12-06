import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout } from "../services/auth.api";

export const useAuth = () => {
    const { user, setUser, loading, setLoading } = useContext(AuthContext);

    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        try {
<<<<<<< Updated upstream
            const data = await login({ email, password })
            if (!data?.user) {
                return { succeeded: false, error: "Login response did not include a user." }
            }
            setUser(data.user)
            return { succeeded: true }
        } catch (error) {
            return {
                succeeded: false,
                error: error.response?.data?.message || "Unable to log in. Check your credentials and try again."
            }
=======
            const data = await login({ email, password });
            setUser(data.user);
        } catch (err) {
            console.error(err);
>>>>>>> Stashed changes
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        try {
<<<<<<< Updated upstream
            const data = await register({ username, email, password })
            if (!data?.user) {
                return false
            }
            setUser(data.user)
            return true
        } catch (err) {
            return false
=======
            const data = await register({ username, email, password });
            setUser(data.user);
        } catch (err) {
            console.error(err);
>>>>>>> Stashed changes
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        setLoading(true);
        try {
            await logout();
            setUser(null);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return { user, loading, handleRegister, handleLogin, handleLogout };
};