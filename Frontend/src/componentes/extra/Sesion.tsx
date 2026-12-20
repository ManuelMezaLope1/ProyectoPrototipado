
import { LogOut, Check, LogIn } from "lucide-react";
import { useEffect, useState } from "react";

interface AbriendoSesionProps {
    entrando?: boolean;
}

interface CerrandoSesionProps {
    terminado?: boolean;
}

export function AbriendoSesion({ entrando= false }: AbriendoSesionProps) {
    const [empezando, setEmpezando] = useState(false);

    useEffect(() => {
        if (entrando) {
            setEmpezando(true);
        }
    }, [entrando]);

    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
            <div className="relative flex h-20 w-20 items-center justify-center">
                {empezando ? (
                    <Check size={38} className="animate-[aparecer_0.4s_ease-out] text-sara-ink"/>
                ) : (
                    <LogIn size={38} strokeWidth={1.2} className="animate-[entrar_1s_ease-in-in_infinite] text-sara-ink"/>
                )}
            </div>

            <p className="mt-5 text-xs uppercase tracking-[0.3em] text-sara-ink">
                {empezando
                    ? "Sesión abierta correctamente"
                    : "Empezando sesión..."}
            </p>
        </div>
    );
}

export function CerrandoSesion({ terminado = false }: CerrandoSesionProps) {
    const [finalizado, setFinalizado] = useState(false);

    useEffect(() => {
        if (terminado) {
            setFinalizado(true);
        }
    }, [terminado]);

    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
            <div className="relative flex h-20 w-20 items-center justify-center">
                {finalizado ? (
                    <Check size={38} className="animate-[aparecer_0.4s_ease-out] text-sara-ink"/>
                ) : (
                    <LogOut size={38} strokeWidth={1.2} className="animate-[salir_1s_ease-in-out_infinite] text-sara-ink"/>
                )}
            </div>

            <p className="mt-5 text-xs uppercase tracking-[0.3em] text-sara-ink">
                {finalizado
                    ? "Sesión cerrada correctamente"
                    : "Cerrando sesión..."}
            </p>
        </div>
    );
}