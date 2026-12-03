import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexto/AuthContexto";

const ProteccionRuta = () => {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    return <Outlet />;
};

export default ProteccionRuta;