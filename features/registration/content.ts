/**
 * The words of the registration.
 *
 * Every word that the person reads lives here, in Mexican Spanish, so that the copy
 * can be reviewed in one place and a change of the wording does not touch a
 * component. The complete notice of privacy is a legal text that the company
 * writes: until it is delivered, the provisional text below stands in its place.
 */

export interface FieldContent {
  /** The name of the field, the same one the form and the server use. */
  name: string;
  /** The label the person reads. */
  label: string;
  /** The help of the field, under the label. */
  help: string;
  /** The kind of the field. */
  type: "text" | "email" | "password" | "select";
  /** The text that is shown when the field is empty. */
  placeholder?: string;
  /** The options, when the field is a choice. */
  options?: { value: string; label: string }[];
}

export const registrationContent = {
  meta: {
    title: "Registra tu privada | Calzada App",
    description: "Registra tu privada o tu edificio departamental y adminístralo desde Calzada App."
  },
  intro: {
    title: "Registra tu privada y adminístrala desde aquí",
    body: "Vas a registrar tu privada o tu edificio departamental y vas a ser su primer administrador. Solo pedimos el mínimo para empezar: el nombre, el tipo, el código postal, tu nombre, tu correo y tu contraseña."
  },
  fields: [
    {
      name: "privateDevelopmentName",
      label: "Nombre de la privada",
      help: "El nombre con el que la conoce la gente de tu privada. Máximo 120 caracteres.",
      type: "text",
      placeholder: "Privada Los Nogales"
    },
    {
      name: "kind",
      label: "¿Qué vas a administrar?",
      help: "Una privada tiene calles y un edificio departamental tiene pisos.",
      type: "select",
      options: [
        { value: "private_development", label: "Una privada" },
        { value: "apartment_building", label: "Un edificio departamental" }
      ]
    },
    {
      name: "postalCode",
      label: "Código postal",
      help: "El código postal de la privada.",
      type: "text",
      placeholder: "06700"
    },
    {
      name: "personName",
      label: "Tu nombre",
      help: "El nombre que verá la gente de tu privada.",
      type: "text",
      placeholder: "Ana López"
    },
    {
      name: "email",
      label: "Tu correo electrónico",
      help: "Aquí te enviamos el código con el que confirmas tu cuenta.",
      type: "email",
      placeholder: "ana@example.com"
    },
    {
      name: "password",
      label: "Tu contraseña",
      help: "La usas para entrar a Calzada App.",
      type: "password"
    }
  ] as FieldContent[],
  javascriptNotice:
    "Esta página necesita JavaScript para enviar el registro. Si tu navegador no lo ejecuta, el formulario no podrá enviar tus datos.",
  rules: {
    password: "La contraseña necesita al menos 8 caracteres, una letra, un número y un símbolo.",
    postalCode: "El código postal tiene cinco dígitos, por ejemplo 06700."
  },
  form: {
    submit: "Registrar mi privada",
    sending: "Enviando el código…"
  },
  privacy: {
    brief:
      "Vamos a recoger el nombre de tu privada, su tipo, su código postal, tu nombre, tu correo y tu contraseña. Necesitamos esos datos para crear y administrar tu privada, y solo las personas de tu propia privada pueden verlos.",
    complete:
      "Aviso de privacidad (texto provisional). Este aviso explica con detalle qué datos recoge Calzada App, con qué fin se utilizan, cuánto tiempo se conservan y con qué medios se puede ejercer el derecho de acceso, rectificación, cancelación y oposición. Los datos sirven para administrar la privada '{{name}}' y solo las personas de esa privada pueden verlos. El texto definitivo lo entrega la empresa que opera Calzada App y sustituye a este contenido provisional.",
    acceptanceLabel: "Sí, acepto el aviso de privacidad",
    completeLabel: "Ver el aviso completo",
    dialogTitle: "Aviso de privacidad",
    closeLabel: "Cerrar el aviso",
    isProvisional: true
  },
  confirmation: {
    title: "Confirma tu correo",
    message:
      "Te enviamos un código a tu correo. Confírmalo para poder entrar a Calzada App; tu privada se crea en ese momento.",
    codeLabel: "Código de seis dígitos",
    submit: "Confirmar el código",
    sending: "Confirmando…",
    resendLabel: "Enviar el código otra vez",
    resending: "Enviando…",
    homeLabel: "Volver al inicio",
    backToFormLabel: "Volver al formulario"
  },
  messages: {
    invalidField: "Revisa el campo marcado y vuelve a intentarlo.",
    registrationFailed:
      "No pudimos completar el registro con ese correo. Revisa los datos e inténtalo de nuevo.",
    tooManyAttempts:
      "Hubo demasiados intentos desde este equipo. Espera un poco y vuelve a intentarlo.",
    emailNotSent: "No pudimos enviar el correo con tu código. Inténtalo de nuevo en un momento.",
    privacyNotAccepted: "Acepta el aviso de privacidad para continuar con el registro.",
    codeInvalid: "El código no es correcto. Revisa los seis dígitos e inténtalo otra vez.",
    codeExpired: "El código ya venció. Pide uno nuevo para continuar.",
    attemptNotFound: "No encontramos un registro pendiente. Vuelve a empezar desde el formulario.",
    attemptExpired: "Tu registro venció. Vuelve a empezar desde el formulario.",
    resendSent: "Te enviamos un código nuevo a tu correo.",
    success: "Tu privada quedó registrada y eres su primer administrador."
  }
} as const;
