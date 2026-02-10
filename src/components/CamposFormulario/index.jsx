import "./campo-formulario.estilos.css";

export function CamposFormulario({ children }) {
  return <fieldset className="campo-form">{children}</fieldset>;
}
