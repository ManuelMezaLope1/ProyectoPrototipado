import { Link } from "react-router-dom";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "./partes/Logo";
import Buscador from "./partes/Buscador";
import { useCart } from "../../../contexto/CarroContexto";
import { useAuth } from "../../../contexto/AuthContexto";
import { obtenerPerfil } from "../../../servicios/auth/UsuarioServicio";
import { obtenerFavoritos } from "../../../servicios/favoritos/FavoritosServicio"
import { getRol, getToken } from "../../../servicios/auth/AuthServicio";

interface HeaderProps {
    isAdmin?: boolean;
}

export default function Header({ isAdmin = false }: HeaderProps) {
    const [open, setOpen] = useState(false);
    const [favs, setFavs] = useState<any[]>([]);
    const [usuario, setUsuario] = useState<any>(null);
    const { count } = useCart();
    const { user, isAuthenticated } = useAuth();

    const rol = getRol();

    if (rol === 'ROLE_ADMIN') {
        isAdmin = true;
    }

    useEffect(() => {
        const token = getToken();

        if (!token) {
            setUsuario(null);
            setFavs([]);
            return;
        }

        async function cargarDatos() {
            try {
                const dataUsuario = await obtenerPerfil();
                setUsuario(dataUsuario);

                const dataProductos = await obtenerFavoritos(dataUsuario.id);
                setFavs(dataProductos ?? []);
            } catch (error) {
                console.error("Error al cargar datos:", error);
                setFavs([]);
            }
        }

        cargarDatos();
    }, [isAuthenticated]);

    return (

        <header className="sticky top-0 z-40 border-b border-sara-line bg-white/95 backdrop-blur">
            <div className="mx-auto flex h-[64px] w-full max-w-[1900px] items-center justify-between gap-3 px-4 sm:px-6 md:h-[76px] md:px-10 xl:px-[100px]">
                <div className="flex min-w-0 flex-1 items-center gap-4 xl:gap-8">
                    <Logo className="shrink-0" />

                    <Buscador className="hidden w-full max-w-[320px] lg:flex xl:max-w-[400px]" />
                </div>

                <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6">
                    <Link to="/inicio">Inicio</Link>
                    <Link to="/catalogo">Catálogo</Link>
                    <Link to="/colecciones">Colecciones</Link>
                    <Link to="/promociones">Promociones</Link>
                    <Link to="/nosotros">Nuestra Tienda</Link>

                    {usuario && isAdmin && (
                        <Link to="/dashboard">Dashboard</Link>
                    )}
                </nav>

                <div className="flex shrink-0 items-center gap-3 sm:gap-4 xl:ml-5">
                    {usuario && (
                        <>
                            <Link to="/favoritos" className="relative" aria-label={`Favoritos (${favs.length})`}>
                                <Heart size={23} strokeWidth={1.5} />

                                {favs.length > 0 && (
                                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-sara-ink px-1 text-[10px] font-semibold text-white">
                                        {favs.length}
                                    </span>
                                )}
                            </Link>

                            <Link to="/carrito" className="relative" aria-label={`Carrito (${count})`}>
                                <ShoppingBag size={23} strokeWidth={1.5} />

                                {count > 0 && (
                                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-sara-ink px-1 text-[10px] font-semibold text-white">
                                        {count}
                                    </span>
                                )}
                            </Link>
                        </>
                    )}

                    <Link to={isAuthenticated ? "/cuenta" : "/login"} className="relative" aria-label={isAuthenticated ? `Mi cuenta (${user?.name})` : "Iniciar sesión"} title={isAuthenticated ? `Hola, ${user?.name}` : "Iniciar sesión"}>
                        <User size={23} strokeWidth={1.5} />

                        {isAuthenticated && (
                            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-sara-ink" />
                        )}
                    </Link>

                    <button type="button" className="xl:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
                        {open
                            ? <X size={25} strokeWidth={1.5} />
                            : <Menu size={25} strokeWidth={1.5} />
                        }
                    </button>
                </div>
            </div>

            <div className="border-t border-sara-line px-4 py-3 lg:hidden">
                <Buscador className="flex w-full mt-3" />
            </div>

            {open && (
                <div className="absolute left-0 top-full w-full border-b border-sara-line bg-white shadow-sm xl:hidden">
                    <nav className="mx-auto flex max-w-[1900px] flex-col px-6 py-5">
                        {[
                            { to: "/inicio", label: "Inicio" },
                            { to: "/catalogo", label: "Catálogo" },
                            { to: "/colecciones", label: "Colecciones" },
                            { to: "/promociones", label: "Promociones" },
                            { to: "/nosotros", label: "Nuestra Tienda" },
                            ...(usuario && isAdmin
                                ? [{ to: "/dashboard", label: "Dashboard" }]
                                : [])
                        ].map((item) => (
                            <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="border-b border-sara-line py-3 text-sm text-sara-ink transition hover:pl-2">
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}