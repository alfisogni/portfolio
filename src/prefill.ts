/**
 * Los enlaces de Servicios llevan a #contact con un mensaje ya escrito. El enlace avisa con
 * este evento y Contact.tsx lo pone en el textarea, solo si está vacío o tiene otro mensaje
 * puesto por este mismo camino: nunca pisa lo que la persona escribió.
 */
const EVENT = "contact:prefill"

export function prefillContact(message: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: message }))
}

export function onPrefillContact(handler: (message: string) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail)
  window.addEventListener(EVENT, listener)
  return () => window.removeEventListener(EVENT, listener)
}
