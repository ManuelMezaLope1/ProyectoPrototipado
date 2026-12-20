
import type { ReactNode } from "react";

interface SpinnerProps {
    mensaje?: string;
    className?: string;
}

export function Cargando({ mensaje = "Preparando tu experiencia...", className = "" }: SpinnerProps) {
    return (
        <>
            <div className={`flex min-h-[50vh] flex-col items-center justify-center gap-6 ${className}`} role="status" aria-live="polite">
                <div className="flex items-center justify-center gap-2 h-12">
                    <span className="w-[3px] h-6 bg-sara-ink animate-[cargar_0.9s_ease-in-out_infinite]" />
                    <span className="w-[3px] h-9 bg-sara-brown animate-[cargar_0.9s_ease-in-out_0.15s_infinite]" />
                    <span className="w-[3px] h-6 bg-sara-ink animate-[cargar_0.9s_ease-in-out_0.3s_infinite]" />
                </div>


                <p className="text-[10px] uppercase tracking-[0.3em] text-sara-stone">
                    {mensaje}
                </p>
            </div >
        </>
    );
}
export function SkeletonProducto() {
    return (
        <div className="overflow-hidden border border-sara-line bg-white">
            <div className="aspect-[3/4] animate-pulse bg-sara-sand" />

            <div className="space-y-3 p-4">
                <div className="h-3 w-2/3 animate-pulse bg-sara-sand" />
                <div className="h-3 w-1/3 animate-pulse bg-sara-cream" />

                <div className="flex justify-between pt-2">
                    <div className="h-4 w-1/4 animate-pulse bg-sara-sand" />
                    <div className="h-4 w-1/4 animate-pulse bg-sara-sand" />
                </div>
            </div>
        </div>
    );
}

interface SkeletonCatalogoProps {
    cantidad?: number;
}

export function SkeletonCatalogo({ cantidad = 6 }: SkeletonCatalogoProps) {
    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:gap-5">
            {Array.from({ length: cantidad }).map((_, index) => (
                <SkeletonProducto key={index} />
            ))}
        </div>
    );
}

export function SkeletonHistorial() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="border border-sara-line bg-white p-4">
                    <div className="aspect-[4/3] animate-pulse bg-sara-sand" />

                    <div className="mt-4 space-y-3">
                        <div className="h-4 w-3/4 animate-pulse bg-sara-sand" />
                        <div className="h-3 w-1/2 animate-pulse bg-sara-cream" />

                        <div className="flex justify-between border-t border-sara-line pt-3">
                            <div className="h-4 w-1/4 animate-pulse bg-sara-sand" />
                            <div className="h-4 w-1/4 animate-pulse bg-sara-sand" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

interface LogoLoaderProps {
    children: ReactNode;
    mensaje?: string;
}

export function LogoLoader({ children, mensaje = "Preparando tu experiencia..." }: LogoLoaderProps) {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-white" role="status" aria-live="polite">
            <div className="animate-pulse">
                {children}
            </div>

            <div className="flex items-center gap-3">
                <Cargando mensaje="" />

                <p className="text-xs tracking-widest text-sara-stone">
                    {mensaje}
                </p>
            </div>
        </div>
    );
}