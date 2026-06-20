import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

interface FormularioLogin {
  email: string;
  password: string;
}

export function Login() {
  const [mensajeExito, setMensajeExito] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormularioLogin>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const enviarFormulario: SubmitHandler<FormularioLogin> = (datos) => {
    setMensajeExito(`Ingresaste con ${datos.email}`);
    reset();
  };

  return (
    <section className="panel-formulario">
      <div>
        <p className="subtitulo">React Form</p>
        <h2>Login</h2>
        <p>
          Accedé para guardar tus personajes favoritos y continuar explorando.
        </p>
      </div>

      <form className="formulario-login" onSubmit={handleSubmit(enviarFormulario)}>
        <div className="campo-formulario">
          <label htmlFor="email">Correo electronico</label>
          <input
            id="email"
            type="email"
            placeholder="nombre@correo.com"
            {...register("email", {
              required: "El correo es obligatorio.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Ingresá un correo válido.",
              },
            })}
          />
          {errors.email !== undefined && (
            <p className="mensaje-validacion">{errors.email.message}</p>
          )}
        </div>

        <div className="campo-formulario">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            placeholder="Mínimo 6 caracteres"
            {...register("password", {
              required: "La contraseña es obligatoria.",
              minLength: {
                value: 6,
                message: "La contraseña debe tener al menos 6 caracteres.",
              },
            })}
          />
          {errors.password !== undefined && (
            <p className="mensaje-validacion">{errors.password.message}</p>
          )}
        </div>

        <button type="submit" disabled={isSubmitting}>
          Ingresar
        </button>
      </form>

      {mensajeExito.length > 0 && (
        <p className="mensaje-estado mensaje-exito">{mensajeExito}</p>
      )}
    </section>
  );
}
