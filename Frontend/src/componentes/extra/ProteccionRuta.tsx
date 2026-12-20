import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../contexto/AuthContexto";
import { getRol } from "../../servicios/auth/AuthServicio";

interface ProteccionRutaProps {
    rolesPermitidos?: string[];
}

const ProteccionRuta = ({ rolesPermitidos }: ProteccionRutaProps) => {
    const { isAuthenticated } = useAuth();
    const location = useLocation();
    const rol = getRol();

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    if (rolesPermitidos && !rolesPermitidos.includes(rol ?? "")) {
        return <Navigate to="/inicio" replace />;
    }

    return <Outlet />;
};

export default ProteccionRuta;