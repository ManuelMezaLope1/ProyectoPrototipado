import { createBrowserRouter } from "react-router";
import App from "../App";
import Inicio from "../paginas/usuario/inicio/Inicio";
import Catalogo from "../paginas/usuario/catalogo/Catalogo";
import Coleccion from "../paginas/usuario/coleccion/Coleccion";
import Promocion from "../paginas/usuario/promocion/Promocion";
import Nosotros from "../paginas/usuario/nosotros/Nosotros";
import Favoritos from "../paginas/usuario/favorito/Favoritos";
import Carro from "../paginas/usuario/Carro/Carro";
import Checkout from "../paginas/usuario/checkout/Checkout";
import Login from "../paginas/usuario/login/Login";
import Registro from "../paginas/usuario/login/Registro";
import Cuenta from "../paginas/usuario/cuenta/Cuenta";
import NotFound from "../componentes/notfound/NotFound";
import ConfirmacionOrden from "../paginas/usuario/checkout/ConfirmacionOrden";
import DetallesPedidos from "../paginas/usuario/cuenta/DetallesPedidos";
import Dashboard from "../paginas/admin/dashboard/dashboard";
import Detalles from "../paginas/usuario/detallesProducto/Detalles";
import ProteccionRuta from "../componentes/extra/ProteccionRuta";
import Check from "../paginas/usuario/checkout/Check";

const routes = createBrowserRouter([
    {
        path: '',
        Component: App,
        children: [
            /*
            ============================================================
            =                       Para Usuarios                      =
            ============================================================
            */
            { index: true, Component: Inicio },
            { path: 'inicio', Component: Inicio },
            { path: 'catalogo', Component: Catalogo },
            { path: 'colecciones', Component: Coleccion },
            { path: 'promociones', Component: Promocion },
            { path: 'nosotros', Component: Nosotros },
            { path: 'login', Component: Login },
            { path: 'registro', Component: Registro },
            { path: '*', Component: NotFound },

            /*
            ============================================================
            =                 Para Usuarios Autenticados                =
            ============================================================
            */
            {
                Component: ProteccionRuta,
                children: [
                    { path: 'favoritos', Component: Favoritos },
                    { path: 'carrito', Component: Carro },
                    { path: 'catalogo/producto/:id', Component: Detalles },
                    { path: 'checkout', Component: Checkout },
                    { path: 'check', Component: Check },
                    { path: 'cuenta', Component: Cuenta },
                    { path: 'pedido/:code', Component: ConfirmacionOrden },
                    { path: 'cuenta/pedidos/:code', Component: DetallesPedidos },
                ]
            },

            /*
            ============================================================
            =                      Para Administrador                  =
            ============================================================
            */
            {
                Component: () => (
                    <ProteccionRuta rolesPermitidos={["ROLE_ADMIN"]} />
                ),
                children: [
                    { path: 'dashboard', Component: Dashboard },
                ]
            },
        ]
    }
]);

export default routes;