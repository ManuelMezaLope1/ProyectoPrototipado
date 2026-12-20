import Field from '../../../../data/Field';


interface Cuenta {
    nombre: any;
    apellido: any;
    correo: any;
    celular: any;
    onContinue: any,
}

// Paso 1: datos de contacto (invitado o cuenta).
export default function ContactStep({ nombre, apellido, correo, celular, onContinue }: Cuenta) {
    return (
        <div className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nombre completo" htmlFor="co-name" className="sm:col-span-2">
                    <input id="co-name" autoComplete="name" value={nombre + apellido}/>
                </Field>

                <Field label="Correo electrónico" htmlFor="co-email" hint="Aquí enviaremos la confirmación.">
                    <input id="co-email" type="email" autoComplete="email" value={correo}/>
                </Field>

                <Field label="Celular" htmlFor="co-phone" hint="Te contactaremos para coordinar.">
                    <input id="co-phone" type="tel" autoComplete="tel" value={celular}/>
                </Field>
                
            </div>

            <button type="button" onClick={onContinue} className="btn-primary">
                Continuar a entrega
            </button>
        </div>
    );
}